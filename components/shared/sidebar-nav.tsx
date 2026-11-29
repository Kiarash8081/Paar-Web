"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { appNavItems } from "@/components/shared/navigation";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface SidebarNavProps {
  onNavigate?: () => void;
}

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname();
  const { t } = useLocale();

  const isActive = (href: string) =>
    href === "/dashboard" ? pathname === "/dashboard" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center border-b px-5">
        <Link
          href="/"
          onClick={onNavigate}
          aria-label={t("common.backToHome")}
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Logo />
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        <p className="px-3 pb-2 text-[11px] font-medium text-muted-foreground">
          {t("dashboard.sidebar.menuLabel")}
        </p>
        <nav aria-label={t("dashboard.sidebar.navAria")} className="space-y-1">
          {appNavItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground",
                )}
              >
                <item.icon
                  className={cn("h-4 w-4 shrink-0", active ? "text-brand-foreground" : "text-muted-foreground")}
                  aria-hidden="true"
                />
                <span className="flex-1">{t(item.labelKey)}</span>
                {active ? <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 rounded-lg border border-dashed bg-slate-50 p-3">
          <p className="text-xs font-semibold">{t("dashboard.sidebar.demoTitle")}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {t("dashboard.sidebar.demoDescription")}
          </p>
        </div>
      </div>

      <div className="shrink-0 border-t p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
            aria-hidden="true"
          >
            {t("dashboard.sidebar.userInitials")}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{t("dashboard.sidebar.userName")}</p>
            <p className="truncate text-xs text-muted-foreground">{t("dashboard.sidebar.userRole")}</p>
          </div>
          <Link
            href="/login"
            onClick={onNavigate}
            aria-label={t("dashboard.sidebar.logoutAria")}
            className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
