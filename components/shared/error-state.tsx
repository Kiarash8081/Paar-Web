"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  title?: string;
  description?: string;
  reset?: () => void;
  className?: string;
}

export function ErrorState({ title, description, reset, className }: ErrorStateProps) {
  const { t } = useLocale();

  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-destructive/25 bg-destructive/5 px-6 py-14 text-center",
        className,
      )}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-background ring-1 ring-destructive/20">
        <AlertTriangle className="h-6 w-6 text-destructive" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-base font-semibold">{title ?? t("states.errorTitle")}</h2>
      <p className="mt-1.5 max-w-md text-sm leading-7 text-muted-foreground">
        {description ?? t("states.errorDescription")}
      </p>
      {reset ? (
        <Button onClick={reset} variant="outline" className="mt-5">
          {t("states.retry")}
        </Button>
      ) : null}
    </div>
  );
}
