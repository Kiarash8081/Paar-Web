"use client";

import { ErrorState } from "@/components/shared/error-state";
import { useLocale } from "@/lib/i18n/provider";

export default function AppError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLocale();

  return (
    <ErrorState
      title={t("states.panelErrorTitle")}
      description={t("states.panelErrorDescription")}
      reset={reset}
    />
  );
}
