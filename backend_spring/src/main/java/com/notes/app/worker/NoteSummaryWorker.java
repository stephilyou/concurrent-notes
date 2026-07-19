package com.notes.app.worker;

import java.time.Duration;
import java.time.Instant;

import org.springframework.context.event.EventListener;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;

import net.devh.boot.grpc.client.inject.GrpcClient;

import com.notes.app.data.EventLog;
import com.notes.app.data.EventLogRepository;
import com.notes.app.grpc.NoteSummaryEvent;
import com.notes.app.grpc.NoteSummaryRequest;
import com.notes.app.grpc.NoteSummaryResponse;
import com.notes.app.grpc.NoteSummaryServiceGrpc;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.boot.context.event.ApplicationReadyEvent;

@Component
public class NoteSummaryWorker {
  private final RedisTemplate<String, byte[]> redis;
  private final SimpMessagingTemplate socket;
  private final EventLogRepository eventLogRepository;

  @GrpcClient("note-summary-service")
  private NoteSummaryServiceGrpc.NoteSummaryServiceBlockingStub mockSummaryService;

  public NoteSummaryWorker(RedisTemplate<String, byte[]> redis,
                           SimpMessagingTemplate socket,
                           EventLogRepository eventLogRepository) {
    this.redis = redis;
    this.socket = socket;
    this.eventLogRepository = eventLogRepository;
  }

  @EventListener(ApplicationReadyEvent.class)
  public void startWorker() {
    new Thread(() -> {
      System.out
          .println("NoteSummaryWorker.java: Summary Worker started. Listening for note_summary_event_queue events");
      while (true) {
        try {
          byte[] bytes = redis.opsForList().leftPop("note_summary_event_queue", Duration.ofSeconds(30));

          if (bytes != null) {
            System.out.println("NoteSummaryWorker.java: Received event bytes, length: " + bytes.length);
            generateSummary(bytes);
          }
          // if null, just loop and wait again
        } catch (Exception e) {
          if (e.getMessage() != null && e.getMessage().contains("timed out")) {
            // ignore timeout, just loop again
            continue;
          }
          System.err.println("Error processing event: " + e.getMessage());
          e.printStackTrace();
        }
      }
    }).start();
  }

  public record NoteSummarySocketMessage(
      String eventId,
      String noteId,
      String status,
      String summary,
      String error,
      long timestamp
  ) {
  }

  private void generateSummary(byte[] bytes) {
    String eventId = null;
    String noteId = null;
    EventLog log = null;
    long eventTimestamp = 0L;
    try {
      // deserialize event
      NoteSummaryEvent event = NoteSummaryEvent.parseFrom(bytes);
      eventId = event.getEventId();
      noteId = event.getNoteId();
      eventTimestamp = event.getTimestamp();

      // update event log to processing
      log = eventLogRepository.findById(eventId).orElseThrow();
      log.setStatus("PROCESSING");
      log.setProcessingAt(Instant.now());
      eventLogRepository.save(log);

      // push PROCESSING status to WebSocket
      socket.convertAndSend("/topic/note-summaries",
          new NoteSummarySocketMessage(eventId, noteId, "PROCESSING", null, null, eventTimestamp));
      System.out.println("NoteSummaryWorker.java: Sent PROCESSING to WebSocket for note " + noteId);

      // use the content captured at event creation time (prevents mixing versions)
      String content = event.getContent();

      // call gRPC
      NoteSummaryResponse response = mockSummaryService.getNoteSummary(
          NoteSummaryRequest.newBuilder().setNoteId(noteId).setContent(content).build());

      String summary = response.getSummary();

      if (summary == null || summary.trim().isEmpty()) {
        throw new IllegalStateException("Empty summary returned from gRPC");
      }

      // update event log to completed
      log.setStatus("COMPLETED");
      log.setSummary(summary);
      log.setCompletedAt(Instant.now());
      eventLogRepository.save(log);

      String destination = "/topic/note-summaries";
      socket.convertAndSend(destination,
          new NoteSummarySocketMessage(eventId, noteId, "COMPLETED", summary, null, eventTimestamp));
      System.out.println("NoteSummaryWorker.java: Sent COMPLETED to WebSocket " + destination + " for note " + noteId);
    } catch (Exception e) {
      System.err.println("NoteSummaryWorker.java: Failed to process event: " + e.getMessage());
      e.printStackTrace();

      // updated event log to failed if needed
      if (log != null) {
        log.setStatus("FAILED");
        log.setFailedAt(Instant.now());
        eventLogRepository.save(log);
      } else if (eventId != null) {
        final String finalEventId = eventId;
        eventLogRepository.findById(finalEventId).ifPresent(l -> {
          l.setStatus("FAILED");
          l.setFailedAt(Instant.now());
          eventLogRepository.save(l);
        });
      }

      if (noteId != null) {
        long failedTimestamp = eventTimestamp > 0 ? eventTimestamp : Instant.now().toEpochMilli();
        String destination = "/topic/note-summaries";
        socket.convertAndSend(destination,
            new NoteSummarySocketMessage(eventId, noteId, "FAILED", null, "Summary could not be generated",
                failedTimestamp));
        System.out.println("NoteSummaryWorker.java: Sent FAILED to WebSocket " + destination + " for note " + noteId);
      }
    }
  }
}
