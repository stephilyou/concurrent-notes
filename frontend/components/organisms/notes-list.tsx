"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Client } from "@stomp/stompjs";
import { NoteCard } from "@/components/molecules/note-card";
import { Note } from "@/types/note";
import { SummaryInfo, SummaryStatus } from "@/types/summary";

const GRAPHQL_URL = "/graphql";

const NOTES_QUERY = `
  query {
    notes {
      id
      content
      color
      updatedAt
    }
  }
`;

async function fetchNotes(): Promise<Note[]> {
  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: NOTES_QUERY }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Failed to fetch notes");
  const json = await response.json();
  return json.data.notes.map(
    (n: { id: string; content: string; color: string; updatedAt: string }) => ({
      id: String(n.id),
      content: n.content,
      color: n.color,
      date: n.updatedAt,
    })
  );
}

export function NotesList() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [summaries, setSummaries] = useState<Record<string, SummaryInfo>>({});
  const notesRef = useRef<Note[]>([]);

  useEffect(() => {
    notesRef.current = notes;
  }, [notes]);

  // fetch notes
  useEffect(() => {
    fetchNotes()
      .then(setNotes)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // refetch notes if updated or deleted
  useEffect(() => {
    const handler = () => {
      fetchNotes().then(setNotes).catch(console.error);
    };
    window.addEventListener("notes-refresh", handler);
    return () => window.removeEventListener("notes-refresh", handler);
  }, []);

  useEffect(() => {
    if (typeof sessionStorage === "undefined") return;
    const pendingId = sessionStorage.getItem("pendingSummaryNoteId");
    if (!pendingId || !notes.some((n) => String(n.id) === pendingId)) return;
    setSummaries((prev) => ({
      ...prev,
      [pendingId]: {
        status: "PROCESSING",
        text: "",
        timestamp: Date.now(),
      },
    }));
    sessionStorage.removeItem("pendingSummaryNoteId");
  }, [notes]);

  // connect to STOMP WebSocket and subscribe to note summary events
  useEffect(() => {
    const client = new Client({
      brokerURL: "ws://localhost:8000/ws",
      onConnect: () => {
        console.log("NotesList: Connected to WebSocket /topic/note-summaries");

        client.subscribe("/topic/note-summaries", (msg) => {
          type SocketMessage = {
            eventId?: string | null;
            noteId: string;
            status: SummaryStatus;
            summary?: string | null;
            error?: string | null;
            timestamp: number;
          };

          let parsed: SocketMessage | null = null;
          try {
            parsed = JSON.parse(msg.body) as SocketMessage;
          } catch (e) {
            console.error("NotesList: Failed to parse WebSocket message", e);
            return;
          }

          const noteId = String(parsed.noteId);
          const status = parsed.status;
          const timestamp =
            typeof parsed.timestamp === "number" ? parsed.timestamp : Date.now();
          const text = parsed.summary ?? "";

          // If this note isn't in the list yet (e.g. just created in another tab or add page),
          // refetch so the card appears and we can show the skeleton/summary.
          const hasNote = notesRef.current.some((n) => String(n.id) === noteId);
          if (!hasNote) {
            fetchNotes().then(setNotes).catch(console.error);
          }

          setSummaries((prev) => {
            const existing = prev[noteId];

            if (status === "COMPLETED") {
              // ignore stale COMPLETED updates if there is a newer timestamp
              if (
                existing?.status === "COMPLETED" &&
                existing.timestamp != null &&
                timestamp != null &&
                timestamp <= existing.timestamp
              ) {
                return prev;
              }
              return { ...prev, [noteId]: { status, text, timestamp } };
            }

            if (status === "PROCESSING") {
              if (
                existing?.status === "COMPLETED" &&
                existing.timestamp != null &&
                timestamp != null &&
                timestamp <= existing.timestamp
              ) {
                return prev;
              }
              return { ...prev, [noteId]: { status, text: "", timestamp } };
            }

            if (status === "FAILED") {
              if (
                existing?.status === "COMPLETED" &&
                existing.timestamp != null &&
                timestamp != null &&
                timestamp <= existing.timestamp
              ) {
                return prev;
              }
              return {
                ...prev,
                [noteId]: {
                  status,
                  text: "Summary could not be generated",
                  timestamp,
                },
              };
            }

            return prev;
          });
        });
      },
      onDisconnect: () => {
        console.log("NotesList: Disconnected from WebSocket");
      },
    });

    client.activate();

    // disconnect on unmount
    return () => {
      client.deactivate();
    };
  }, []);

  if (loading) {
    return (
      <ul className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-max list-none flex-1">
        {Array.from({ length: 3 }).map((_, i) => (
          <li key={i}>
            <div className="p-6 rounded-2xl shadow-sm min-h-[200px] bg-gray-200 animate-pulse" />
          </li>
        ))}
      </ul>
    );
  }

  if (notes.length === 0) {
    return (
      <p className="text-center py-12 text-gray-600">
        No notes yet. Add your first note!
      </p>
    );
  }

  return (
    <ul className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-max list-none flex-1">
      {notes.map((note) => (
        <li key={note.id}>
          <Link href={`/?noteId=${note.id}`} scroll={false}>
            <NoteCard
              content={note.content}
              color={note.color}
              date={note.date}
              summary={summaries[note.id]}
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
