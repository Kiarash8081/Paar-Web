"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Phone, Package, MessagesSquare, Info, X } from "lucide-react";
import { asset } from "@/lib/asset";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

const GUIDE_IMAGE = asset("/brand/paarlift-guide-robot.png");

export function SiteGuide() {
  const { t, dir } = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const panelId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!mounted) return null;

  const links = [
    { href: "/product", label: t("guide.products"), icon: Package },
    { href: "/requests/new", label: t("guide.consult"), icon: MessagesSquare },
    { href: "/contact-us", label: t("guide.contact"), icon: Phone },
    { href: "/about", label: t("guide.about"), icon: Info },
  ] as const;

  return (
    <div className="pointer-events-none fixed bottom-5 z-[60] flex flex-col items-end gap-3 end-4 sm:bottom-6 sm:end-6">
      <div className="pointer-events-auto relative flex flex-col items-end gap-3">
        <div
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={`${panelId}-title`}
          aria-hidden={!open}
          className={cn(
            "origin-bottom overflow-hidden rounded-2xl border border-border/80 bg-background/95 shadow-xl backdrop-blur-md transition-all duration-300",
            "w-[min(100vw-2rem,20rem)]",
            open
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none invisible translate-y-3 scale-95 opacity-0",
          )}
        >
          <div className="relative overflow-hidden bg-primary px-4 pb-4 pt-3 text-primary-foreground">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,hsl(var(--brand)/0.35),transparent_55%)]"
            />
            <div className="relative flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-900/40 ring-1 ring-white/15">
                  <Image
                    src={GUIDE_IMAGE}
                    alt=""
                    width={112}
                    height={112}
                    className="h-12 w-12 object-contain"
                    priority={false}
                  />
                </div>
                <div>
                  <p id={`${panelId}-title`} className="text-sm font-semibold tracking-tight">
                    {t("guide.name")}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-300">{t("guide.greeting")}</p>
                </div>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-md p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={t("guide.close")}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav aria-label={t("guide.name")} className="flex flex-col p-2">
            {links.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand ring-1 ring-brand/15">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="flex-1 font-medium">{label}</span>
                <Arrow
                  className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-end gap-2">
          {!open ? (
            <span className="guide-label mb-2 hidden rounded-full border border-border/70 bg-background/95 px-3 py-1.5 text-xs font-semibold text-foreground shadow-md backdrop-blur sm:inline-flex">
              {t("guide.name")}
            </span>
          ) : null}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? t("guide.close") : t("guide.open")}
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "group relative flex h-[4.75rem] w-[4.75rem] items-center justify-center overflow-hidden rounded-full bg-background shadow-[0_12px_32px_-8px_rgb(0_0_0/0.35)] ring-2 ring-brand/50 transition-transform duration-300",
              "hover:scale-105 hover:ring-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              open && "scale-95 ring-brand",
            )}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 animate-pulse rounded-full bg-brand/15 opacity-70"
            />
            <Image
              src={GUIDE_IMAGE}
              alt=""
              width={96}
              height={96}
              className="relative h-[4.1rem] w-[4.1rem] object-contain transition-transform duration-500 group-hover:scale-110"
              priority={false}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
