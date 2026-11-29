"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { LanguageMenu, ThemeMenu } from "@/components/shared/preferences";
import { SidebarNav } from "@/components/shared/sidebar-nav";
import { UserMenu } from "@/components/shared/user-menu";
import { useLocale } from "@/lib/i18n/provider";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-slate-50/70">
      {/* سایدبار ثابت در دسکتاپ؛ در RTL در سمت راست قرار می‌گیرد */}
      <aside className="fixed inset-y-0 start-0 z-30 hidden w-64 border-e bg-background lg:flex lg:flex-col">
        <SidebarNav />
      </aside>

      {/* سایدبار موبایل به صورت Drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent title={t("dashboard.sidebar.menuLabel")} side="start" className="p-0">
          <SidebarNav onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex min-h-screen flex-col lg:ps-64">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/85 lg:px-8">
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              variant="outline"
              size="icon"
              aria-label={t("dashboard.sidebar.menuLabel")}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <Link href="/dashboard" aria-label={t("nav.dashboard")}>
              <Logo showWordmark={false} />
            </Link>
          </div>
          <p className="hidden text-sm font-medium text-muted-foreground lg:block">
            {t("header.panelLabel")}
          </p>
          <div className="flex items-center gap-1">
            <LanguageMenu />
            <ThemeMenu />
            <UserMenu />
          </div>
        </header>

        <main id="main-content" className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
