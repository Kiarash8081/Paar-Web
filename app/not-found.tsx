"use client";

import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { useLocale } from "@/lib/i18n/provider";

export default function NotFound() {
  const { t } = useLocale();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-16 text-center">
      <Link href="/" aria-label={t("header.backHome")}>
        <Logo />
      </Link>
      <span className="mt-10 flex h-14 w-14 items-center justify-center rounded-full bg-background ring-1 ring-border">
        <SearchX className="h-7 w-7 text-muted-foreground" aria-hidden="true" />
      </span>
      <h1 className="mt-5 text-2xl font-bold">{t("notFound.title")}</h1>
      <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
        {t("notFound.description")}
      </p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <Button asChild variant="brand">
          <Link href="/">{t("notFound.backHome")}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/boards">{t("notFound.viewBoards")}</Link>
        </Button>
      </div>
    </div>
  );
}
