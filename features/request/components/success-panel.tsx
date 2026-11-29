"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocale } from "@/lib/i18n/provider";

interface SuccessPanelProps {
  onReset: () => void;
}

export function SuccessPanel({ onReset }: SuccessPanelProps) {
  const { t } = useLocale();

  return (
    <Card className="mx-auto max-w-xl p-8 text-center sm:p-10">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
        <CheckCircle2 className="h-7 w-7 text-success" aria-hidden="true" />
      </span>

      <h2 className="mt-5 text-xl font-bold">{t("wizard.success.title")}</h2>
      <p className="mt-2 text-sm leading-7 text-muted-foreground">
        {t("wizard.success.description")}
      </p>

      <div className="mt-6 rounded-lg border border-dashed bg-slate-50 px-4 py-3">
        <p className="text-xs text-muted-foreground">{t("wizard.success.trackingLabel")}</p>
        <p className="mt-1 text-sm font-semibold tracking-wide" dir="ltr">
          REQ-DEMO-0001
        </p>
      </div>

      <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <Button asChild variant="brand">
          <Link href="/dashboard">{t("wizard.success.backDashboard")}</Link>
        </Button>
        <Button type="button" variant="outline" onClick={onReset}>
          {t("wizard.success.newRequest")}
        </Button>
        <Button asChild variant="ghost">
          <Link href="/boards">{t("wizard.success.viewBoards")}</Link>
        </Button>
      </div>
    </Card>
  );
}
