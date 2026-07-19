package com.notes.app.data;

import jakarta.persistence.*;
import java.time.Instant;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

@Entity
@Table(name = "EVENT_LOGS")
@EntityListeners(AuditingEntityListener.class)
public class EventLog {

  @Id
  @Column(name = "EVENT_ID")
  private String eventId;

  @Column(name = "NOTE_ID", nullable = false)
  private Long noteId;

  @Column(name = "EVENT_STATUS", nullable = false)
  private String status;

  @Column(name = "NOTE_SUMMARY", columnDefinition = "TEXT")
  private String summary;

  @CreatedDate
  @Column(name = "CREATED_AT", nullable = false, updatable = false)
  private Instant createdAt;

  @Column(name = "PROCESSING_AT")
  private Instant processingAt;

  @Column(name = "COMPLETED_AT")
  private Instant completedAt;

  @Column(name = "FAILED_AT")
  private Instant failedAt;

  public EventLog() {
  }

  public EventLog(String eventId, Long noteId, String status) {
    this.eventId = eventId;
    this.noteId = noteId;
    this.status = status;
  }

  public String getEventId() {
    return eventId;
  }

  public void setEventId(String eventId) {
    this.eventId = eventId;
  }

  public Long getNoteId() {
    return noteId;
  }

  public void setNoteId(Long noteId) {
    this.noteId = noteId;
  }

  public String getStatus() {
    return status;
  }

  public void setStatus(String status) {
    this.status = status;
  }

  public String getSummary() {
    return summary;
  }

  public void setSummary(String summary) {
    this.summary = summary;
  }

  public Instant getCreatedAt() {
    return createdAt;
  }

  public void setCreatedAt(Instant createdAt) {
    this.createdAt = createdAt;
  }

  public Instant getProcessingAt() {
    return processingAt;
  }

  public void setProcessingAt(Instant processingAt) {
    this.processingAt = processingAt;
  }

  public Instant getCompletedAt() {
    return completedAt;
  }

  public void setCompletedAt(Instant completedAt) {
    this.completedAt = completedAt;
  }

  public Instant getFailedAt() {
    return failedAt;
  }

  public void setFailedAt(Instant failedAt) {
    this.failedAt = failedAt;
  }
}
