"use client";

import { Info, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useRequestLabels } from "@/features/request/display";
import { getComplexById, getPanelById, issueOptions } from "@/features/request/mock-data";
import type { RequestWizardValues } from "@/features/request/schemas";
import type { LocalAttachment } from "@/features/request/types";
import { useLocale } from "@/lib/i18n/provider";

interface SummaryStepProps {
  values: RequestWizardValues;
  attachment: LocalAttachment | null;
  onEdit: (step: number) => void;
}

interface SummaryRowProps {
  label: string;
  onEdit: () => void;
  children: React.ReactNode;
}

function SummaryRow({ label, onEdit, children }: SummaryRowProps) {
  const { t } = useLocale();

  return (
    <div className="flex items-start justify-between gap-4 p-4 sm:p-5">
      <div className="min-w-0 space-y-1">
        <dt className="text-xs text-muted-foreground">{label}</dt>
        <dd className="text-sm leading-6">{children}</dd>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onEdit}
        aria-label={t("wizard.summary.editAria", { label })}
        className="shrink-0"
      >
        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
        {t("common.edit")}
      </Button>
    </div>
  );
}

export function SummaryStep({ values, attachment, onEdit }: SummaryStepProps) {
  const { t, dictionary } = useLocale();
  const { complexDisplay, panelDisplay } = useRequestLabels();
  const complex = getComplexById(values.complexId);
  const panel = values.unknownPanel ? undefined : getPanelById(values.panelId);

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h2 className="text-lg font-semibold">{t("wizard.summary.title")}</h2>
        <p className="text-sm leading-7 text-muted-foreground">{t("wizard.summary.description")}</p>
      </div>

      <dl className="divide-y rounded-lg border">
        <SummaryRow label={t("wizard.summary.labels.complex")} onEdit={() => onEdit(0)}>
          {complex ? (
            <>
              <span className="font-medium">{complexDisplay(complex).name}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">
                {t("wizard.summary.complexMeta", {
                  code: complex.code,
                  city: complexDisplay(complex).city,
                })}
              </span>
            </>
          ) : (
            <span className="text-muted-foreground">{t("wizard.summary.notSelected")}</span>
          )}
        </SummaryRow>

        <SummaryRow label={t("wizard.summary.labels.panel")} onEdit={() => onEdit(1)}>
          {values.unknownPanel ? (
            <span>{t("wizard.summary.unknownPanel")}</span>
          ) : panel ? (
            <>
              <span className="font-medium">{panelDisplay(panel).name}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">
                {t("wizard.summary.panelMeta", {
                  brand: panelDisplay(panel).brand,
                  code: panel.modelCode,
                })}
              </span>
            </>
          ) : (
            <span className="text-muted-foreground">{t("wizard.summary.notSelected")}</span>
          )}
        </SummaryRow>

        <SummaryRow label={t("wizard.summary.labels.issues")} onEdit={() => onEdit(2)}>
          {values.issueTypes.length > 0 ? (
            <span className="flex flex-wrap gap-1.5">
              {values.issueTypes.map((issue) => {
                const issueIndex = issueOptions.findIndex((option) => option === issue);
                return (
                  <Badge key={issue} variant="secondary" className="font-normal">
                    {dictionary.wizard.problem.issues[issueIndex] ?? issue}
                  </Badge>
                );
              })}
            </span>
          ) : (
            <span className="text-muted-foreground">{t("wizard.summary.noIssues")}</span>
          )}
        </SummaryRow>

        <SummaryRow label={t("wizard.summary.labels.description")} onEdit={() => onEdit(2)}>
          {values.description.trim() ? (
            <span className="whitespace-pre-wrap">{values.description.trim()}</span>
          ) : (
            <span className="text-muted-foreground">{t("wizard.summary.noDescription")}</span>
          )}
        </SummaryRow>

        <SummaryRow label={t("wizard.summary.labels.image")} onEdit={() => onEdit(2)}>
          {attachment ? (
            <span className="break-all">{attachment.file.name}</span>
          ) : (
            <span className="text-muted-foreground">{t("wizard.summary.noImage")}</span>
          )}
        </SummaryRow>
      </dl>

      <Alert variant="info">
        <Info aria-hidden="true" />
        <AlertTitle>{t("wizard.summary.alertTitle")}</AlertTitle>
        <AlertDescription>{t("wizard.summary.alertDescription")}</AlertDescription>
      </Alert>
    </div>
  );
}
