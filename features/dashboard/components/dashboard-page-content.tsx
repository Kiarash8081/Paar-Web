"use client";

import Link from "next/link";
import { ClipboardList, Clock3, Info, Package, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/features/dashboard/components/stat-card";
import { RecentRequests } from "@/features/dashboard/components/recent-requests";
import { QuickActions } from "@/features/dashboard/components/quick-actions";
import { dashboardStats } from "@/features/dashboard/mock-data";
import { mockRequests } from "@/features/requests/mock-data";
import { useLocale } from "@/lib/i18n/provider";

const statIcons = [ClipboardList, Clock3, Sparkles, Package];

export function DashboardPageContent() {
  const { t, dictionary } = useLocale();

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("dashboard.title")}
        description={t("dashboard.description")}
        actions={
          <Button asChild variant="brand">
            <Link href="/requests/new">{t("common.newRequest")}</Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {dashboardStats.map((stat, index) => {
          const Icon = statIcons[index] ?? ClipboardList;
          const labels = dictionary.dashboard.stats[stat.id];
          return (
            <StatCard
              key={stat.id}
              label={labels.label}
              value={stat.value}
              hint={labels.hint}
              icon={Icon}
            />
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentRequests requests={mockRequests.slice(0, 4)} />
        </div>

        <div className="space-y-6">
          <QuickActions />

          <Alert variant="info">
            <Info aria-hidden="true" />
            <AlertTitle>{t("dashboard.alertTitle")}</AlertTitle>
            <AlertDescription>{t("dashboard.alertDescription")}</AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
}
