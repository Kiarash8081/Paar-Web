"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { RequestsView } from "@/features/requests/components/requests-view";
import { mockRequests } from "@/features/requests/mock-data";
import { useLocale } from "@/lib/i18n/provider";

export function RequestsPageContent() {
  const { t } = useLocale();

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("requests.title")}
        description={t("requests.description")}
        actions={
          <Button asChild variant="brand">
            <Link href="/requests/new">{t("common.newRequest")}</Link>
          </Button>
        }
      />
      <RequestsView requests={mockRequests} />
    </div>
  );
}
