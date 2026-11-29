"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Inbox, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/empty-state";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { StatusBadge } from "@/features/requests/components/status-badge";
import { useRequestsDisplay } from "@/features/requests/display";
import type { MockRequest, RequestStatus } from "@/features/requests/types";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const statusFilters: ("all" | RequestStatus)[] = ["all", "pending", "in_review", "completed"];

interface RequestsViewProps {
  requests: MockRequest[];
}

export function RequestsView({ requests }: RequestsViewProps) {
  const { t, dictionary, fmtNumber } = useLocale();
  const { requestDisplay } = useRequestsDisplay();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | RequestStatus>("all");
  const [selectedRequest, setSelectedRequest] = useState<MockRequest | null>(null);

  const labeledRequests = useMemo(
    () => requests.map((request) => ({ request, display: requestDisplay(request) })),
    [requests, requestDisplay],
  );

  const filteredRequests = useMemo(() => {
    const term = query.trim().toLowerCase();
    return labeledRequests.filter(({ request, display }) => {
      const matchesQuery =
        term.length === 0 ||
        [request.id, display.complexName, display.panelLabel].some((value) =>
          value.toLowerCase().includes(term),
        );
      const matchesStatus = statusFilter === "all" || request.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [labeledRequests, query, statusFilter]);

  const resetFilters = () => {
    setQuery("");
    setStatusFilter("all");
  };

  const hasFilters = query.trim().length > 0 || statusFilter !== "all";
  const selectedDisplay = selectedRequest ? requestDisplay(selectedRequest) : null;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search
            className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder={t("requests.searchPlaceholder")}
            className="ps-9"
            aria-label={t("requests.searchAria")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div role="group" aria-label={t("requests.filterAria")} className="flex flex-wrap gap-1.5">
          {statusFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={statusFilter === filter}
              onClick={() => setStatusFilter(filter)}
              className={cn(
                "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                statusFilter === filter
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
            >
              {filter === "all" ? t("common.all") : dictionary.requests.statuses[filter]}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground" aria-live="polite">
        {t("requests.count", { count: fmtNumber(filteredRequests.length) })}
      </p>

      {filteredRequests.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title={t("requests.emptyTitle")}
          description={t("requests.emptyDescription")}
          action={
            hasFilters ? (
              <Button variant="outline" onClick={resetFilters}>
                {t("common.removeFilters")}
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="overflow-hidden rounded-lg border bg-card">
          <table className="hidden w-full text-sm md:table">
            <caption className="sr-only">{t("requests.tableCaption")}</caption>
            <thead className="bg-slate-50 text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="p-3 text-start font-medium">
                  {t("requests.th.id")}
                </th>
                <th scope="col" className="p-3 text-start font-medium">
                  {t("requests.th.complex")}
                </th>
                <th scope="col" className="p-3 text-start font-medium">
                  {t("requests.th.status")}
                </th>
                <th scope="col" className="p-3 text-start font-medium">
                  {t("requests.th.date")}
                </th>
                <th scope="col" className="p-3 text-start font-medium">
                  {t("requests.th.actions")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredRequests.map(({ request, display }) => (
                <tr key={request.id} className="hover:bg-slate-50/60">
                  <td className="p-3 font-medium" dir="ltr">
                    <span className="inline-block">{request.id}</span>
                  </td>
                  <td className="p-3">{display.complexName}</td>
                  <td className="p-3">
                    <StatusBadge status={request.status} />
                  </td>
                  <td className="p-3 text-muted-foreground">{display.dateLabel}</td>
                  <td className="p-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedRequest(request)}
                      aria-label={t("requests.viewAria", { id: request.id })}
                    >
                      {t("requests.view")}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="divide-y md:hidden">
            {filteredRequests.map(({ request, display }) => (
              <div key={request.id} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold" dir="ltr">
                    {request.id}
                  </span>
                  <StatusBadge status={request.status} />
                </div>
                <dl className="mt-3 space-y-1.5 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">{t("common.complex")}</dt>
                    <dd>{display.complexName}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">{t("common.date")}</dt>
                    <dd>{display.dateLabel}</dd>
                  </div>
                </dl>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3 w-full"
                  onClick={() => setSelectedRequest(request)}
                  aria-label={t("requests.viewAria", { id: request.id })}
                >
                  {t("requests.viewDetails")}
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      <Dialog
        open={selectedRequest !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedRequest(null);
        }}
      >
        <DialogContent>
          {selectedRequest && selectedDisplay ? (
            <>
              <DialogHeader>
                <DialogTitle>{t("requests.dialogTitle")}</DialogTitle>
                <DialogDescription>{t("requests.dialogDescription")}</DialogDescription>
              </DialogHeader>

              <dl className="space-y-3 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted-foreground">{t("requests.labels.id")}</dt>
                  <dd className="font-medium" dir="ltr">
                    {selectedRequest.id}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted-foreground">{t("requests.labels.complex")}</dt>
                  <dd className="font-medium">{selectedDisplay.complexName}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted-foreground">{t("requests.labels.panel")}</dt>
                  <dd className="max-w-[60%] text-end font-medium">{selectedDisplay.panelLabel}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted-foreground">{t("requests.labels.status")}</dt>
                  <dd>
                    <StatusBadge status={selectedRequest.status} />
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="text-muted-foreground">{t("requests.labels.date")}</dt>
                  <dd className="font-medium">{selectedDisplay.dateLabel}</dd>
                </div>
                <div className="border-t pt-3">
                  <dt className="text-muted-foreground">{t("requests.labels.issue")}</dt>
                  <dd className="mt-1 leading-7">{selectedDisplay.issueSummary}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-1.5">
                <Badge variant="outline">{t("requests.demoBadge")}</Badge>
                <Badge variant="outline">{t("requests.noServerBadge")}</Badge>
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setSelectedRequest(null)}>
                  {t("common.close")}
                </Button>
                <Button asChild variant="brand">
                  <Link href="/requests/new">{t("common.newRequest")}</Link>
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
