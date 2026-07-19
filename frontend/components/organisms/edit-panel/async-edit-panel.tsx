import { EditPanel } from "@/components/organisms/edit-panel/edit-panel";
import { Note } from "@/types/note";

const GRAPHQL_URL = process.env.API_URL
  ? `${process.env.API_URL}/graphql`
  : "http://127.0.0.1:8000/graphql";

const NOTE_QUERY = `
  query GetNote($noteId: ID!) {
    note(noteId: $noteId) {
      id
      content
      color
      updatedAt
    }
  }
`;

async function fetchNoteById(id: string): Promise<Note | null> {
  // To simulate DB latency, uncomment the following line:
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: NOTE_QUERY, variables: { noteId: id } }),
    cache: "no-store",
  });
  if (!response.ok) return null;
  const json = await response.json();
  if (!json.data?.note) return null;
  const n = json.data.note;
  return { id: String(n.id), content: n.content, color: n.color, date: n.updatedAt };
}

interface AsyncEditPanelProps {
  noteId: string;
}

export async function AsyncEditPanel({ noteId }: AsyncEditPanelProps) {
  const note = await fetchNoteById(noteId);

  if (!note) {
    return (
      <aside className="w-96 sticky top-0 h-fit">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p className="text-gray-500">Note not found</p>
        </div>
      </aside>
    );
  }

  return <EditPanel initialNote={note} />;
}
