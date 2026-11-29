export type RequestStatus = "pending" | "in_review" | "completed";

export interface MockRequest {
  id: string;
  complexIndex: number;
  panelIndex: number | null;
  status: RequestStatus;
  date: string;
  issueIndex: number;
}
