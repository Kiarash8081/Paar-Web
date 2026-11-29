"use client";

import type { UseFormReturn } from "react-hook-form";
import { Check } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUpload } from "@/features/request/components/image-upload";
import { issueOptions, type IssueId } from "@/features/request/mock-data";
import type { RequestWizardValues } from "@/features/request/schemas";
import type { LocalAttachment } from "@/features/request/types";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface ProblemStepProps {
  form: UseFormReturn<RequestWizardValues>;
  attachment: LocalAttachment | null;
  onAttachmentChange: (attachment: LocalAttachment | null) => void;
}

export function ProblemStep({ form, attachment, onAttachmentChange }: ProblemStepProps) {
  const { t, dictionary, fmtNumber } = useLocale();
  const issues = form.watch("issueTypes");
  const description = form.watch("description");
  const error = form.formState.errors.description?.message;

  const toggleIssue = (issue: IssueId) => {
    const nextIssues = issues.includes(issue)
      ? issues.filter((item) => item !== issue)
      : [...issues, issue];

    form.setValue("issueTypes", nextIssues, { shouldValidate: true, shouldDirty: true });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h2 className="text-lg font-semibold">{t("wizard.problem.title")}</h2>
        <p className="text-sm leading-7 text-muted-foreground">{t("wizard.problem.description")}</p>
      </div>

      <div className="space-y-3">
        <p id="issues-label" className="text-sm font-medium">
          {t("wizard.problem.issuesLabel")}
        </p>
        <div role="group" aria-labelledby="issues-label" className="flex flex-wrap gap-2">
          {issueOptions.map((issue, index) => {
            const selected = issues.includes(issue);
            return (
              <button
                key={issue}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleIssue(issue)}
                className={cn(
                  // دکمه‌های چیپ در موبایل بزرگ‌تر هستند تا با انگشت راحت انتخاب شوند.
                  "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:px-3.5 sm:py-1.5 sm:text-xs",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                {selected ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                {dictionary.wizard.problem.issues[index]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <Label htmlFor="description">{t("wizard.problem.descriptionLabel")}</Label>
          <span className="text-xs text-muted-foreground">
            {fmtNumber(description.length)} / {fmtNumber(1000)}
          </span>
        </div>
        <Textarea
          id="description"
          rows={5}
          maxLength={1000}
          placeholder={t("wizard.problem.placeholder")}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "description-help description-error" : "description-help"}
          {...form.register("description")}
        />
        <p id="description-help" className="text-xs leading-5 text-muted-foreground">
          {t("wizard.problem.help")}
        </p>
        {error ? (
          <p id="description-error" role="alert" className="text-xs font-medium text-destructive">
            {error}
          </p>
        ) : null}
      </div>

      <ImageUpload attachment={attachment} onChange={onAttachmentChange} />
    </div>
  );
}
