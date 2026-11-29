"use client";

import { useLocale } from "@/lib/i18n/provider";

export function SkipLink() {
  const { t } = useLocale();

  return (
    <a
      href="#main-content"
      className="sr-only z-[100] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:start-4 focus:top-4"
    >
      {t("common.skipToContent")}
    </a>
  );
}
