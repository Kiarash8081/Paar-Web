"use client";

import type { UseFormReturn } from "react-hook-form";
import { Info } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useRequestLabels } from "@/features/request/display";
import { mockPanels } from "@/features/request/mock-data";
import type { RequestWizardValues } from "@/features/request/schemas";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface PanelStepProps {
  form: UseFormReturn<RequestWizardValues>;
}

export function PanelStep({ form }: PanelStepProps) {
  const { t } = useLocale();
  const { panelDisplay } = useRequestLabels();
  const unknownPanel = form.watch("unknownPanel");
  const panelId = form.watch("panelId");
  const error = form.formState.errors.panelId?.message;

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h2 className="text-lg font-semibold">{t("wizard.panel.title")}</h2>
        <p className="text-sm leading-7 text-muted-foreground">{t("wizard.panel.description")}</p>
      </div>

      <fieldset disabled={unknownPanel} className={cn("space-y-3", unknownPanel && "opacity-60")}>
        <legend className="sr-only">{t("wizard.panel.legend")}</legend>
        {mockPanels.map((panel) => {
          const checked = panelId === panel.id;
          const display = panelDisplay(panel);
          return (
            <label
              key={panel.id}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2",
                checked ? "border-primary bg-slate-50" : "hover:bg-slate-50",
              )}
            >
              <input
                type="radio"
                name="panelId"
                value={panel.id}
                checked={checked}
                onChange={() =>
                  form.setValue("panelId", panel.id, { shouldValidate: true, shouldDirty: true })
                }
                className="peer sr-only"
              />
              <span
                className={cn(
                  "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border",
                  checked ? "border-primary" : "border-slate-300",
                )}
                aria-hidden="true"
              >
                {checked ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium">{display.name}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {t("wizard.panel.meta", { brand: display.brand, code: panel.modelCode })}
                </span>
              </span>
            </label>
          );
        })}
      </fieldset>

      <div className="rounded-lg border p-4">
        <div className="flex items-start gap-3">
          <Checkbox
            id="unknown-panel"
            checked={unknownPanel}
            onCheckedChange={(checked) => {
              form.setValue("unknownPanel", checked === true, { shouldDirty: true });
              form.setValue("panelId", "", { shouldDirty: true });
            }}
          />
          <div>
            <Label htmlFor="unknown-panel" className="text-sm">
              {t("wizard.panel.unknownLabel")}
            </Label>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {t("wizard.panel.unknownHelp")}
            </p>
          </div>
        </div>

        {unknownPanel ? (
          <Alert variant="info" className="mt-4">
            <Info aria-hidden="true" />
            <AlertTitle>{t("wizard.panel.alertTitle")}</AlertTitle>
            <AlertDescription>{t("wizard.panel.alertDescription")}</AlertDescription>
          </Alert>
        ) : null}
      </div>

      {error ? (
        <p id="panel-error" role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
