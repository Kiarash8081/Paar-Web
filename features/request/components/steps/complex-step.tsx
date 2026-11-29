"use client";

import type { UseFormReturn } from "react-hook-form";
import { ComplexAutocomplete } from "@/features/request/components/complex-autocomplete";
import type { RequestWizardValues } from "@/features/request/schemas";
import { useLocale } from "@/lib/i18n/provider";

interface ComplexStepProps {
  form: UseFormReturn<RequestWizardValues>;
}

export function ComplexStep({ form }: ComplexStepProps) {
  const { t } = useLocale();
  const error = form.formState.errors.complexId?.message;
  const value = form.watch("complexId");

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h2 className="text-lg font-semibold">{t("wizard.complex.title")}</h2>
        <p className="text-sm leading-7 text-muted-foreground">{t("wizard.complex.description")}</p>
      </div>

      <ComplexAutocomplete
        value={value}
        onChange={(id) =>
          form.setValue("complexId", id, { shouldValidate: true, shouldDirty: true })
        }
        onBlur={() => form.trigger("complexId")}
        invalid={Boolean(error)}
        describedBy={error ? "complex-error" : undefined}
      />

      {error ? (
        <p id="complex-error" role="alert" className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : null}

      <p className="text-xs leading-5 text-muted-foreground">{t("wizard.complex.note")}</p>
    </div>
  );
}
