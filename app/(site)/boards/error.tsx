"use client";

import { ErrorState } from "@/components/shared/error-state";
import { useLocale } from "@/lib/i18n/provider";

export default function BoardsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLocale();

  return (
    <div className="container py-10 md:py-14">
      <ErrorState
        title={t("states.boardsErrorTitle")}
        description={t("states.boardsErrorDescription")}
        reset={reset}
      />
    </div>
  );
}
