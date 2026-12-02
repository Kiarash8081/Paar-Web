
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeCheck,
  ChevronDown,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  LanguageMenu,
  ThemeMenu,
} from "@/components/shared/preferences";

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
  const [scrolled, setScrolled] = useState(false);

  const onHome = pathname === "/";
  const overlay = onHome && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  const isActive = (href: string) => {
    const target = normalizeHref(href);

    if (target === "/") {
      return pathname === "/";
    }

    return (
      pathname === target ||
      pathname.startsWith(`${target}/`)
    );
  };

  const isGroupActive = (group: MenuGroup) =>
    isActive(group.href) ||
    group.children.some((child) => isActive(child.href));

  const navLinkClass = (active: boolean) =>
    cn(
      "rounded-lg px-3 py-2.5 text-[13px] font-medium",
      "transition-all duration-200",
      active
        ? overlay
          ? "bg-white/10 text-white"
          : "bg-brand/10 text-brand"
        : overlay
          ? "text-white/85 hover:bg-white/10 hover:text-white"
          : "text-foreground/80 hover:bg-accent hover:text-foreground"
    );

  return (
    <header
      className={cn(
        "z-40 transition-all duration-300",
        onHome
          ? "fixed inset-x-0 top-0"
          : "sticky top-0",
        overlay
          ? "border-b border-white/15 bg-slate-950/45 text-white shadow-lg backdrop-blur-xl"
          : "border-b border-border/70 bg-background/90 text-foreground shadow-sm backdrop-blur-xl"
      )}
    >
      {/* Top information bar */}

      <div
        className={cn(
          "hidden border-b border-white/10 bg-primary text-white md:block",
          onHome && "md:hidden"
        )}
      >
        <div className="container flex h-9 items-center justify-between gap-4 text-[11px]">

          <div className="flex items-center gap-5">

            <a
              href={`tel:${site.phone.replace(/-/g, "")}`}
              dir="ltr"
              className="inline-flex items-center gap-1.5 tabular-nums text-slate-200 transition-colors hover:text-white"
            >
              <Phone
                className="h-3 w-3 text-brand"
                aria-hidden="true"
              />
              {fmtNumber(site.phone)}
            </a>

            <a
              href={`mailto:${site.email}`}
              dir="ltr"
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
            >
              <Mail
                className="h-3 w-3 text-brand"
                aria-hidden="true"
              />
              {site.email}
            </a>

          </div>

          <Link
            href="/about-us"
            className="inline-flex items-center gap-1.5 font-medium text-slate-300 transition-colors hover:text-white"
          >
            <BadgeCheck
              className="h-3.5 w-3.5 text-brand"
              aria-hidden="true"
            />
            شرکت دانش‌بنیان · سیستم کنترل آسانسور پارلیفت
          </Link>

        </div>
      </div>

      {/* Main navigation */}

      <div className="container flex h-[76px] items-center justify-between gap-3">

        {/* Logo */}

        <Link
          href="/"
          aria-label="صفحه اصلی"
          className="shrink-0 rounded-md transition-transform duration-300 hover:scale-[1.03]"
        >
          <Logo />
        </Link>

        {/* Desktop navigation */}

        <nav
          aria-label="منوی اصلی"
          className="hidden items-center gap-1 lg:flex"
        >

          <Link
            href="/"
            className={navLinkClass(pathname === "/")}
            aria-current={pathname === "/" ? "page" : undefined}
          >
            خانه
          </Link>

          {menu.map((group) =>
            group.children.length ? (

              <div
                key={group.label}
                className="flex items-center"
              >

                <Link
                  href={normalizeHref(group.href)}
                  className={navLinkClass(isGroupActive(group))}
                >
                  {group.label}
                </Link>

                <DropdownMenu>

                  <DropdownMenuTrigger
                    aria-label={`زیرمنوی ${group.label}`}
                    className={cn(
                      "inline-flex h-9 w-7 items-center justify-center rounded-lg",
                      "outline-none transition-all duration-200",
                      "focus-visible:ring-2 focus-visible:ring-ring",
                      overlay
                        ? "text-white/70 hover:bg-white/10 hover:text-white"
                        : "text-foreground/60 hover:bg-accent hover:text-foreground"
                    )}
                  >
                    <ChevronDown
                      className="h-4 w-4 transition-transform duration-200"
                      aria-hidden="true"
                    />
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="start"
                    sideOffset={8}
                    className={cn(
                      "max-h-[75vh] overflow-y-auto rounded-xl border shadow-xl",
                      group.children.length > 10
                        ? "w-[420px]"
                        : "w-72"
                    )}
                  >

                    <DropdownMenuItem asChild>
                      <Link
                        href={normalizeHref(group.href)}
                        className="font-semibold text-brand"
                      >
                        مشاهده همه {group.label}
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuSeparator />

                    {group.children.length > 10 ? (

                      <div className="grid grid-cols-2 gap-x-1">

                        {group.children.map((child) => (
                          <DropdownMenuItem
                            key={child.href}
                            asChild
                          >
                            <Link href={normalizeHref(child.href)}>
                              {child.label}
                            </Link>
                          </DropdownMenuItem>
                        ))}

                      </div>

                    ) : (

                      group.children.map((child) => (
                        <DropdownMenuItem
                          key={child.href}
                          asChild
                        >
                          <Link href={normalizeHref(child.href)}>
                            {child.label}
                          </Link>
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
                className={navLinkClass(isActive(group.href))}
                aria-current={
                  isActive(group.href) ? "page" : undefined
                }
              >
                {group.label}
              </Link>

            )
          )}

        </nav>

        {/* Desktop actions */}

        <div className="hidden items-center gap-2 lg:flex">

          <LanguageMenu />
          <ThemeMenu />

          <Button
            asChild
            variant="ghost"
            size="sm"
            className="ms-1 rounded-lg transition-all duration-200 hover:bg-accent"
          >
            <Link href="/login">
              ورود
            </Link>
          </Button>

          <Button
            asChild
            variant="brand"
            size="sm"
            className="rounded-lg px-5 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <Link href="/contact-us">
              ارتباط با کارشناسان
            </Link>
          </Button>

        </div>

        {/* Mobile actions */}

        <div className="flex items-center gap-1 lg:hidden">

          <LanguageMenu />
          <ThemeMenu />

          <button
            type="button"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200",
              overlay
                ? "border-white/30 text-white hover:bg-white/10"
                : "border-border text-foreground hover:bg-accent"
            )}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              menuOpen ? "بستن منو" : "باز کردن منو"
            }
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

        </div>

      </div>

      {/* Mobile navigation */}

      {menuOpen && (

        <div
          id="mobile-navigation"
          className="border-t border-border/70 bg-background/95 shadow-xl backdrop-blur-xl lg:hidden"
        >

          <nav
            aria-label="منوی موبایل"
            className="container max-h-[75vh] overflow-y-auto py-3"
          >

            <Link
              href="/"
              className={cn(
                "mb-1 block rounded-xl px-3 py-3.5 text-[15px] font-medium transition-colors",
                pathname === "/"
                  ? "bg-secondary text-brand"
                  : "text-muted-foreground hover:bg-accent"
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
                      "mb-1 block rounded-xl px-3 py-3.5 text-[15px] font-medium transition-colors",
                      isActive(group.href)
                        ? "bg-secondary text-brand"
                        : "text-muted-foreground hover:bg-accent"
                    )}
                  >
                    {group.label}
                  </Link>
                );

              }

              return (

                <div
                  key={group.label}
                  className="mb-1"
                >

                  <div className="flex items-center gap-1">

                    <Link
                      href={normalizeHref(group.href)}
                      className={cn(
                        "flex-1 rounded-xl px-3 py-3.5 text-[15px] font-medium transition-colors",
                        isGroupActive(group)
                          ? "bg-secondary text-brand"
                          : "text-muted-foreground hover:bg-accent"
                      )}
                    >
                      {group.label}
                    </Link>

                    <button
                      type="button"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      aria-expanded={expanded}
                      aria-label={`زیرمنوی ${group.label}`}
                      onClick={() =>
                        setOpenGroup(
                          expanded ? null : group.label
                        )
                      }
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          expanded && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                  </div>

                  {expanded && (

                    <div className="mb-2 ms-3 border-s border-border ps-3">

                      <Link
                        href={normalizeHref(group.href)}
                        className="block rounded-lg px-3 py-2.5 text-[15px] font-semibold text-brand hover:bg-accent"
                      >
                        مشاهده همه {group.label}
                      </Link>

                      {group.children.map((child) => (

                        <Link
                          key={child.href}
                          href={normalizeHref(child.href)}
                          className="block rounded-lg px-3 py-2.5 text-[15px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                        >
                          {child.label}
                        </Link>

                      ))}

                    </div>

                  )}

                </div>

              );

            })}

            {/* Mobile buttons */}

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4">

              <Button
                asChild
                variant="outline"
                className="rounded-xl"
              >
                <Link href="/login">
                  ورود
                </Link>
              </Button>

              <Button
                asChild
                variant="brand"
                className="rounded-xl shadow-sm"
              >
                <Link href="/contact-us">
                  ارتباط با کارشناسان
                </Link>
              </Button>

            </div>

          </nav>

        </div>

      )}

    </header>
  );
}
