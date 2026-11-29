"use client";

import { Check } from "lucide-react";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface WizardStepperProps {
  currentStep: number;
}

export function WizardStepper({ currentStep }: WizardStepperProps) {
  const { t, dictionary, fmtNumber } = useLocale();
  const steps = dictionary.wizard.steps;

  return (
    <>
      <ol className="grid grid-cols-4 gap-2 sm:gap-3" aria-label={t("wizard.stepperAria")}>
        {steps.map((label, index) => {
          const isComplete = index < currentStep;
          const isActive = index === currentStep;

          return (
            <li key={label} aria-current={isActive ? "step" : undefined} className="min-w-0">
              <div
                className={cn(
                  "h-1.5 rounded-full",
                  isComplete || isActive ? "bg-brand" : "bg-slate-200",
                )}
                aria-hidden="true"
              />
              <div className="mt-2 flex items-start gap-1.5 sm:items-center">
                <span
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold",
                    isComplete && "border-brand bg-brand text-brand-foreground",
                    isActive && "border-primary bg-primary text-primary-foreground",
                    !isComplete && !isActive && "border-slate-300 bg-background text-muted-foreground",
                  )}
                  aria-hidden="true"
                >
                  {isComplete ? <Check className="h-3 w-3" /> : fmtNumber(index + 1)}
                </span>
                <span
                  className={cn(
                    // در موبایل برچسب‌های بلند حذف می‌شوند و فقط عنوان مرحله فعلی زیر استپر نمایش داده می‌شود.
                    "hidden text-[11px] leading-4 sm:inline sm:text-xs sm:leading-5",
                    isActive ? "font-semibold text-foreground" : "text-muted-foreground",
                  )}
                >
                  {label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-xs font-medium text-foreground sm:hidden">
        {t("wizard.stepMobile", {
          current: fmtNumber(currentStep + 1),
          total: fmtNumber(steps.length),
          title: steps[currentStep] ?? "",
        })}
      </p>
    </>
  );
}
