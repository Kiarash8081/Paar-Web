"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BadgeCheck, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LanguageMenu, ThemeMenu } from "@/components/shared/preferences";
import { Logo } from "@/components/shared/logo";
import { normalizeHref } from "@/lib/catalog";
import { site } from "@/lib/site";
import { useLocale } from "@/lib/i18n/provider";
import type { MenuGroup } from "@/lib/db";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  menu: MenuGroup[];
}

export function SiteHeader({ menu }: SiteHeaderProps) {
  const pathname = usePathname();
  const { fmtNumber } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    setMenuOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  const isActive = (href: string) => {
    const target = normalizeHref(href);
    if (target === "/") return pathname === "/";
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  const isGroupActive = (group: MenuGroup) =>
    isActive(group.href) || group.children.some((child) => isActive(child.href));

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="hidden border-b border-white/10 bg-primary text-white md:block">
        <div className="container flex h-9 items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center gap-5">
            <a
              href={`tel:${site.phone.replace(/-/g, "")}`}
              dir="ltr"
              className="inline-flex items-center gap-1.5 tabular-nums text-slate-200 transition-colors hover:text-white"
            >
              <Phone className="h-3 w-3 text-brand" aria-hidden="true" />
              {fmtNumber(site.phone)}
            </a>
            <a
              href={`mailto:${site.email}`}
              dir="ltr"
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
            >
              <Mail className="h-3 w-3 text-brand" aria-hidden="true" />
              {site.email}
            </a>
          </div>
          <Link
            href="/about-us"
            className="inline-flex items-center gap-1.5 font-medium text-slate-300 transition-colors hover:text-white"
          >
            <BadgeCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            شرکت دانش‌بنیان · سیستم کنترل آسانسور پارلیفت
          </Link>
        </div>
      </div>

      <div className="container flex h-16 items-center justify-between gap-3">
        <Link href="/" aria-label="صفحه اصلی" className="shrink-0 rounded-md">
          <Logo />
        </Link>

        <nav aria-label="منوی اصلی" className="hidden items-center gap-0.5 lg:flex">
          <Link
            href="/"
            className={cn(
              "rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
              pathname === "/" ? "text-brand" : "text-foreground/80 hover:bg-accent hover:text-foreground",
            )}
          >
            خانه
          </Link>
          {menu.map((group) =>
            group.children.length ? (
              <div key={group.label} className="flex items-center">
                <Link
                  href={normalizeHref(group.href)}
                  className={cn(
                    "rounded-md px-2 py-2 text-[13px] font-medium transition-colors",
                    isGroupActive(group)
                      ? "text-brand"
                      : "text-foreground/80 hover:bg-accent hover:text-foreground",
                  )}
                >
                  {group.label}
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label={`زیرمنوی ${group.label}`}
                    className="inline-flex h-8 w-6 items-center justify-center rounded-md text-foreground/60 outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    className={cn(
                      "max-h-[75vh] overflow-y-auto",
                      group.children.length > 10 ? "w-[420px]" : "w-72",
                    )}
                  >
                    <DropdownMenuItem asChild>
                      <Link href={normalizeHref(group.href)} className="font-semibold text-brand">
                        مشاهده همه {group.label}
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {group.children.length > 10 ? (
                      <div className="grid grid-cols-2 gap-x-1">
                        {group.children.map((child) => (
                          <DropdownMenuItem key={child.href} asChild>
                            <Link href={normalizeHref(child.href)}>{child.label}</Link>
                          </DropdownMenuItem>
                        ))}
                      </div>
                    ) : (
                      group.children.map((child) => (
                        <DropdownMenuItem key={child.href} asChild>
                          <Link href={normalizeHref(child.href)}>{child.label}</Link>
                        </DropdownMenuItem>
                      ))
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ) : (
              <Link
                key={group.href}
                href={normalizeHref(group.href)}
                className={cn(
                  "rounded-md px-3 py-2 text-[13px] font-medium transition-colors",
                  isActive(group.href)
                    ? "text-brand"
                    : "text-foreground/80 hover:bg-accent hover:text-foreground",
                )}
                aria-current={isActive(group.href) ? "page" : undefined}
              >
                {group.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <LanguageMenu />
          <ThemeMenu />
          <Button asChild variant="ghost" size="sm" className="ms-1">
            <Link href="/login">ورود</Link>
          </Button>
          <Button asChild variant="brand" size="sm">
            <Link href="/contact-us">ارتباط با کارشناسان</Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <LanguageMenu />
          <ThemeMenu />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border text-foreground"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-navigation" className="border-t bg-background lg:hidden">
          <nav aria-label="منوی موبایل" className="container max-h-[75vh] overflow-y-auto py-3">
            <Link
              href="/"
              className={cn(
                "block rounded-md px-3 py-2.5 text-sm font-medium",
                pathname === "/" ? "bg-secondary text-brand" : "text-muted-foreground",
              )}
            >
              خانه
            </Link>
            {menu.map((group) => {
              const expanded = openGroup === group.label;
              if (!group.children.length) {
                return (
                  <Link
                    key={group.href}
                    href={normalizeHref(group.href)}
                    className={cn(
                      "block rounded-md px-3 py-2.5 text-sm font-medium",
                      isActive(group.href) ? "bg-secondary text-brand" : "text-muted-foreground",
                    )}
                  >
                    {group.label}
                  </Link>
                );
              }
              return (
                <div key={group.label}>
                  <div className="flex items-center">
                    <Link
                      href={normalizeHref(group.href)}
                      className={cn(
                        "flex-1 rounded-md px-3 py-2.5 text-sm font-medium",
                        isGroupActive(group) ? "bg-secondary text-brand" : "text-muted-foreground",
                      )}
                    >
                      {group.label}
                    </Link>
                    <button
                      type="button"
                      className="me-1 inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      aria-expanded={expanded}
                      aria-label={`زیرمنوی ${group.label}`}
                      onClick={() => setOpenGroup(expanded ? null : group.label)}
                    >
                      <ChevronDown
                        className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {expanded ? (
                    <div className="mb-2 ms-3 border-s ps-3">
                      <Link
                        href={normalizeHref(group.href)}
                        className="block rounded-md px-3 py-2 text-sm font-semibold text-brand"
                      >
                        مشاهده همه {group.label}
                      </Link>
                      {group.children.map((child) => (
                        <Link
                          key={child.href}
                          href={normalizeHref(child.href)}
                          className="block rounded-md px-3 py-2 text-sm text-muted-foreground"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t pt-4">
              <Button asChild variant="outline">
                <Link href="/login">ورود</Link>
              </Button>
              <Button asChild variant="brand">
                <Link href="/contact-us">ارتباط با کارشناسان</Link>
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}