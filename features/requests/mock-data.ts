import type { MockRequest } from "@/features/requests/types";

/**
 * داده‌های نمایشی درخواست‌ها. به‌جای متن آماده، ایندکس‌های داده نمونه و تاریخ
 * ISO نگه داشته می‌شود تا نمایش هر زبان از دیکشنری خوانده شود.
 */
export const mockRequests: MockRequest[] = [
  {
    id: "REQ-1042",
    complexIndex: 1,
    panelIndex: 0,
    status: "pending",
    date: "2025-11-23",
    issueIndex: 0,
  },
  {
    id: "REQ-1041",
    complexIndex: 2,
    panelIndex: null,
    status: "in_review",
    date: "2025-11-19",
    issueIndex: 1,
  },
  {
    id: "REQ-1038",
    complexIndex: 3,
    panelIndex: 1,
    status: "completed",
    date: "2025-11-10",
    issueIndex: 2,
  },
  {
    id: "REQ-1035",
    complexIndex: 4,
    panelIndex: 2,
    status: "in_review",
    date: "2025-11-02",
    issueIndex: 3,
  },
  {
    id: "REQ-1031",
    complexIndex: 0,
    panelIndex: 0,
    status: "completed",
    date: "2025-10-22",
    issueIndex: 4,
  },
  {
    id: "REQ-1027",
    complexIndex: 1,
    panelIndex: null,
    status: "pending",
    date: "2025-10-14",
    issueIndex: 5,
  },
];
