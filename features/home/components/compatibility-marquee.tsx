"use client";

import type { CSSProperties } from "react";
import { useLocale } from "@/lib/i18n/provider";

/**
 * نوار متحرک آرام برای معرفی حوزه‌های پوشش‌داده‌شده.
 * نسخه تکراری از درخت دسترس‌پذیری خارج است، با هاور متوقف می‌شود
 * و در حالت کاهش حرکت (prefers-reduced-motion) ثابت می‌ماند.
 */
export function CompatibilityMarquee() {
  const { t, dictionary, dir } = useLocale();

  return (
    <section aria-label={t("home.marqueeLabel")} className="border-b bg-card/50">
      <div className="container flex items-center gap-4 py-3.5">
        <span className="hidden shrink-0 items-center gap-2 text-xs font-semibold text-foreground sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          {t("home.marqueeLabel")}
        </span>

        <div className="marquee relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_left,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_left,transparent,black_10%,black_90%,transparent)]">
          <div
            className={dir === "ltr" ? "marquee-track marquee-ltr" : "marquee-track"}
            style={{ "--marquee-duration": "52s" } as CSSProperties}
          >
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 || undefined}
                className="flex shrink-0 items-center gap-6 pe-6"
              >
                {dictionary.home.marquee.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 whitespace-nowrap text-xs font-medium text-muted-foreground"
                  >
                    <span className="h-1 w-1 rounded-full bg-brand/80" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
