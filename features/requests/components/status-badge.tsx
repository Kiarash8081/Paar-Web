"use client";

import { Badge } from "@/components/ui/badge";
import { useLocale } from "@/lib/i18n/provider";
import type { RequestStatus } from "@/features/requests/types";

const statusVariant: Record<RequestStatus, "warning" | "info" | "success"> = {
  pending: "warning",
  in_review: "info",
  completed: "success",
};

export function StatusBadge({ status }: { status: RequestStatus }) {
  const { dictionary } = useLocale();

  return (
    <Badge variant={statusVariant[status]} className="gap-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {dictionary.requests.statuses[status]}
    </Badge>
  );
}
