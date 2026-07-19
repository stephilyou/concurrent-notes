package com.notes.app.service;

import com.notes.app.data.EventLog;
import com.notes.app.data.EventLogRepository;
import com.notes.app.data.Note;
import com.notes.app.data.NoteRepository;
import com.notes.app.grpc.NoteSummaryEvent;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class NoteService {
  private static final String NOTE_SUMMARY_EVENT_QUEUE = "note_summary_event_queue";

  private final NoteRepository noteRepository;
  private final EventLogRepository eventLogRepository;
  private final RedisTemplate<String, byte[]> redis;

  public NoteService(NoteRepository noteRepository,
                     EventLogRepository eventLogRepository,
                     RedisTemplate<String, byte[]> redis) {
    this.noteRepository = noteRepository;
    this.eventLogRepository = eventLogRepository;
    this.redis = redis;
  }

  public List<Note> getAllNotes() {
    return noteRepository.findAllByOrderByCreatedAtDesc();
  }

  public Optional<Note> getNoteById(Long noteId) {
    return noteRepository.findById(noteId);
  }

  public Note createNote(String content, String color) {
    // validate content and color
    Note note = noteRepository.save(new Note(content, color));

    // event log with status queued
    String eventId = UUID.randomUUID().toString();
    EventLog log = new EventLog(eventId, note.getId(), "QUEUED");
    eventLogRepository.save(log);

    // build note summary event
    long now = System.currentTimeMillis();
    NoteSummaryEvent event = NoteSummaryEvent.newBuilder()
        .setEventId(eventId)
        .setNoteId(String.valueOf(note.getId()))
        .setEventStatus("QUEUED")
        .setTimestamp(now)
        .setContent(note.getContent())
        .build();

    // push to redis
    redis.opsForList().rightPush(NOTE_SUMMARY_EVENT_QUEUE, event.toByteArray());

    System.out.println("NoteService.java: Queued summary job for note: " + note.getId());

    return note;
  }

  public Optional<Note> updateNote(Long noteId, String content, String color) {
    return noteRepository.findById(noteId).map(note -> {
      note.setContent(content);
      note.setColor(color);
      Note saved = noteRepository.save(note);

      // queue a new summary event on updates as well
      String eventId = UUID.randomUUID().toString();
      EventLog log = new EventLog(eventId, saved.getId(), "QUEUED");
      eventLogRepository.save(log);

      long now = System.currentTimeMillis();
      NoteSummaryEvent event = NoteSummaryEvent.newBuilder()
          .setEventId(eventId)
          .setNoteId(String.valueOf(saved.getId()))
          .setEventStatus("QUEUED")
          .setTimestamp(now)
          .setContent(saved.getContent())
          .build();

      redis.opsForList().rightPush(NOTE_SUMMARY_EVENT_QUEUE, event.toByteArray());
      System.out.println("NoteService.java: Queued summary job for updated note: " + saved.getId());

      return saved;
    });
  }

  public boolean deleteNote(Long noteId) {
    if (noteRepository.existsById(noteId)) {
      noteRepository.deleteById(noteId);
      return true;
    }
    return false;
  }
}