"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { useLocale } from "@/lib/i18n/provider";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const { t, dir, dictionary } = useLocale();
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex min-h-screen flex-col px-5 py-6 sm:px-8 lg:px-14">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={t("header.backHome")}
            className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Logo />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-md text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t("auth.backToSite")}
            <BackIcon className="h-4 w-4" aria-hidden="true" />
          </Link>
        </header>

        <main id="main-content" className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">{children}</div>
        </main>

        <footer>
          <p className="text-center text-xs text-muted-foreground">{t("auth.footerNote")}</p>
        </footer>
      </div>

      <aside
        className="hidden flex-col justify-between border-s bg-primary p-10 lg:flex xl:p-14"
        aria-label={t("auth.asideAria")}
      >
        <Logo tone="dark" />

        <div className="max-w-md">
          <h2 className="text-2xl font-bold leading-relaxed text-white">{t("auth.asideTitle")}</h2>
          <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-300">
            {dictionary.auth.asideBenefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <p className="text-xs leading-6 text-slate-300">{t("auth.asideNote")}</p>
        </div>
      </aside>
    </div>
  );
}
