import { useMemo } from "react";
import type { Locale } from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/provider";
import type { MockRequest } from "@/features/requests/types";

const dateFormatters: Record<Locale, Intl.DateTimeFormat> = {
  fa: new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }),
  ar: new Intl.DateTimeFormat("ar-EG", { dateStyle: "medium", timeZone: "UTC" }),
  zh: new Intl.DateTimeFormat("zh-CN", { dateStyle: "medium", timeZone: "UTC" }),
};

export function useRequestsDisplay() {
  const { locale, dictionary } = useLocale();

  return useMemo(() => {
    const formatDate = (iso: string) => dateFormatters[locale].format(new Date(iso));

    return {
      requestDisplay(request: MockRequest) {
        return {
          complexName: dictionary.wizard.complex.sampleNames[request.complexIndex] ?? "",
          panelLabel:
            request.panelIndex === null
              ? dictionary.requests.unknownPanel
              : (dictionary.wizard.panel.sampleNames[request.panelIndex] ?? ""),
          issueSummary: dictionary.requests.sampleIssues[request.issueIndex] ?? "",
          dateLabel: formatDate(request.date),
        };
      },
    };
  }, [locale, dictionary]);
}
