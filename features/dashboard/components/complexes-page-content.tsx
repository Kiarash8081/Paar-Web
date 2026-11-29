"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Building2, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { mockComplexes } from "@/features/request/mock-data";
import { useRequestLabels } from "@/features/request/display";
import { useLocale } from "@/lib/i18n/provider";

export function ComplexesPageContent() {
  const { t, dir } = useLocale();
  const { complexDisplay } = useRequestLabels();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-6">
      <PageHeader title={t("complexes.title")} description={t("complexes.description")} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {mockComplexes.map((complex) => {
          const display = complexDisplay(complex);
          return (
            <div key={complex.id} className="flex flex-col rounded-lg border bg-card p-5">
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge variant="outline">{t("common.demo")}</Badge>
              </div>
              <h2 className="mt-4 text-sm font-semibold">{display.name}</h2>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {t("complexes.meta", {
                  code: complex.code,
                  city: display.city,
                  units: display.units,
                })}
              </p>
              <Link
                href="/requests/new"
                className="mt-4 inline-flex items-center gap-1.5 rounded-md text-xs font-medium text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {t("complexes.requestLink")}
                <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          );
        })}
      </div>

      <Alert variant="info">
        <Info aria-hidden="true" />
        <AlertTitle>{t("complexes.alertTitle")}</AlertTitle>
        <AlertDescription>{t("complexes.alertDescription")}</AlertDescription>
      </Alert>
    </div>
  );
}
