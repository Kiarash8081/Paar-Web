"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { WizardStepper } from "@/features/request/components/wizard-stepper";
import { ComplexStep } from "@/features/request/components/steps/complex-step";
import { PanelStep } from "@/features/request/components/steps/panel-step";
import { ProblemStep } from "@/features/request/components/steps/problem-step";
import { SummaryStep } from "@/features/request/components/steps/summary-step";
import { SuccessPanel } from "@/features/request/components/success-panel";
import {
  createRequestWizardSchema,
  defaultRequestValues,
  type RequestWizardValues,
} from "@/features/request/schemas";
import type { LocalAttachment } from "@/features/request/types";
import { useLocale } from "@/lib/i18n/provider";

const STEP_FIELDS: (keyof RequestWizardValues)[][] = [
  ["complexId"],
  ["panelId", "unknownPanel"],
  ["issueTypes", "description"],
  [],
];

const LAST_STEP = 3;

export function RequestWizard() {
  const { t, dictionary, fmtNumber, dir } = useLocale();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [attachment, setAttachment] = useState<LocalAttachment | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const schema = useMemo(
    () => createRequestWizardSchema(dictionary.validation),
    [dictionary],
  );

  const form = useForm<RequestWizardValues>({
    resolver: zodResolver(schema),
    defaultValues: defaultRequestValues,
    mode: "onTouched",
  });

  const values = form.watch();

  // خطاهای نمایش‌داده‌شده پس از تغییر زبان با پیام‌های زبان جدید بازاعتبارسنجی می‌شوند.
  useEffect(() => {
    if (Object.keys(form.formState.errors).length > 0) void form.trigger();
  }, [schema, form]);

  // آدرس Blob تصویر پیش‌نمایش پس از حذف یا خروج از صفحه آزاد می‌شود.
  useEffect(() => {
    const previewUrl = attachment?.previewUrl;
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [attachment]);

  const scrollToTop = () => {
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleNext = async () => {
    const valid = await form.trigger(STEP_FIELDS[step]);
    if (!valid) return;
    setStep((current) => Math.min(current + 1, LAST_STEP));
    scrollToTop();
  };

  const handleBack = () => {
    setStep((current) => Math.max(current - 1, 0));
    scrollToTop();
  };

  const handleEdit = (targetStep: number) => {
    setStep(targetStep);
    scrollToTop();
  };

  const onSubmit = form.handleSubmit(async () => {
    setIsSubmitting(true);
    // شبیه‌سازی تأخیر شبکه؛ در نسخه نهایی با Server Action و ثبت واقعی جایگزین می‌شود.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setIsSubmitting(false);
    setSubmitted(true);
    scrollToTop();
  });

  const handleReset = () => {
    setAttachment(null);
    form.reset(defaultRequestValues);
    setStep(0);
    setSubmitted(false);
    scrollToTop();
  };

  return (
    <div ref={containerRef} className="scroll-mt-24">
      {submitted ? (
        <SuccessPanel onReset={handleReset} />
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <Card className="overflow-hidden">
            <div className="border-b bg-slate-50 px-5 py-5 sm:px-6">
              <WizardStepper currentStep={step} />
            </div>

            <div className="p-5 sm:p-6">
              {step === 0 ? <ComplexStep form={form} /> : null}
              {step === 1 ? <PanelStep form={form} /> : null}
              {step === 2 ? (
                <ProblemStep form={form} attachment={attachment} onAttachmentChange={setAttachment} />
              ) : null}
              {step === 3 ? (
                <SummaryStep values={values} attachment={attachment} onEdit={handleEdit} />
              ) : null}

              <div className="mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                <Button type="button" variant="outline" onClick={handleBack} disabled={step === 0}>
                  {t("wizard.previous")}
                </Button>

                <div className="flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center">
                  <span className="text-center text-xs text-muted-foreground sm:me-2">
                    {t("wizard.stepCounter", {
                      current: fmtNumber(step + 1),
                      total: fmtNumber(LAST_STEP + 1),
                    })}
                  </span>

                  {step < LAST_STEP ? (
                    <Button type="button" variant="brand" onClick={handleNext}>
                      {t("wizard.next")}
                      <NextIcon className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button type="submit" variant="brand" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          {t("wizard.submitting")}
                        </>
                      ) : (
                        t("wizard.submit")
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </form>
      )}
    </div>
  );
}
