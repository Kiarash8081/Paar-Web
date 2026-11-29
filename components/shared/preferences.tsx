"use client";

import { Check, Languages, Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { locales, localeNames, localeShortNames, type Locale } from "@/lib/i18n/config";
import { useLocale } from "@/lib/i18n/provider";
import { useTheme, type ThemeMode } from "@/lib/theme/theme-provider";
import { cn } from "@/lib/utils";

export function LanguageMenu({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={cn("text-current", className)}
          aria-label={t("prefs.language")}
          title={t("prefs.language")}
        >
          <Languages aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">
          {t("prefs.language")}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {locales.map((item: Locale) => (
          <DropdownMenuItem
            key={item}
            onSelect={() => setLocale(item)}
            className="justify-between gap-3"
          >
            <span className="flex items-center gap-2">
              <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">
                {localeShortNames[item]}
              </span>
              {localeNames[item]}
            </span>
            {locale === item ? <Check className="h-4 w-4 text-brand" aria-hidden="true" /> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const themeOptions: {
  mode: ThemeMode;
  labelKey: "prefs.light" | "prefs.dark" | "prefs.system";
  icon: LucideIcon;
}[] = [
  { mode: "light", labelKey: "prefs.light", icon: Sun },
  { mode: "dark", labelKey: "prefs.dark", icon: Moon },
  { mode: "system", labelKey: "prefs.system", icon: Monitor },
];

export function ThemeMenu({ className }: { className?: string }) {
  const { t } = useLocale();
  const { mode, resolvedTheme, setMode, toggleTheme, mounted } = useTheme();
  const TriggerIcon = !mounted ? Sun : resolvedTheme === "dark" ? Moon : Sun;

  return (
    <div className={cn("flex items-center", className)}>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="text-current"
        aria-label={t("prefs.toggleTheme")}
        title={t("prefs.toggleTheme")}
        onClick={toggleTheme}
      >
        <TriggerIcon aria-hidden="true" />
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-current"
            aria-label={t("prefs.theme")}
            title={t("prefs.title")}
          >
            <Monitor aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-40">
          <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">
            {t("prefs.theme")}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {themeOptions.map((option) => {
            const OptionIcon = option.icon;
            return (
              <DropdownMenuItem
                key={option.mode}
                onSelect={() => setMode(option.mode)}
                className="justify-between gap-3"
              >
                <span className="flex items-center gap-2">
                  <OptionIcon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  {t(option.labelKey)}
                </span>
                {mode === option.mode ? (
                  <Check className="h-4 w-4 text-brand" aria-hidden="true" />
                ) : null}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
