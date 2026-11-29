"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { defaultLocale, isLocale, localeDirections, type Locale } from "@/lib/i18n/config";
import { createTranslator, type MessageKey, type Translate } from "@/lib/i18n/dictionary";
import { ar } from "@/lib/i18n/messages/ar";
import { en } from "@/lib/i18n/messages/en";
import { fa, type Dictionary } from "@/lib/i18n/messages/fa";
import { zh } from "@/lib/i18n/messages/zh";
import { formatNumber } from "@/lib/format";

const STORAGE_KEY = "liftx-locale";

const dictionaries: Record<Locale, Dictionary> = { fa, en, ar, zh };

interface LocaleContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  dictionary: Dictionary;
  t: Translate;
  setLocale: (locale: Locale) => void;
  fmtNumber: (value: string | number) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  const applyLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    document.documentElement.dir = localeDirections[next];
  }, []);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (isLocale(stored) && stored !== defaultLocale) {
      applyLocale(stored);
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isLocale(event.newValue)) {
        applyLocale(event.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [applyLocale]);

  const setLocale = useCallback(
    (next: Locale) => {
      applyLocale(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // اگر ذخیره محلی در دسترس نباشد، زبان فقط برای همین نشست اعمال می‌شود.
      }
    },
    [applyLocale],
  );

  const dictionary = dictionaries[locale];

  const value = useMemo<LocaleContextValue>(() => {
    const t = createTranslator(dictionary);
    return {
      locale,
      dir: localeDirections[locale],
      dictionary,
      t,
      setLocale,
      fmtNumber: (input: string | number) => formatNumber(input, locale),
    };
  }, [locale, dictionary, setLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}

export type { MessageKey };
