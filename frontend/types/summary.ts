export type SummaryStatus = "QUEUED" | "PROCESSING" | "COMPLETED" | "FAILED";

export interface SummaryInfo {
  status: SummaryStatus;
  text?: string;
  timestamp?: number;
}
