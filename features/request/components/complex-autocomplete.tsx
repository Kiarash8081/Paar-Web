"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Building2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRequestLabels } from "@/features/request/display";
import { getComplexById, mockComplexes } from "@/features/request/mock-data";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface ComplexAutocompleteProps {
  value: string;
  onChange: (id: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  describedBy?: string;
}

/**
 * Autocomplete نمایشی روی داده Mock. انتخاب کاربر فقط در State فرم نگه داشته
 * می‌شود و در localStorage یا URL ذخیره نمی‌شود.
 */
export function ComplexAutocomplete({
  value,
  onChange,
  onBlur,
  invalid,
  describedBy,
}: ComplexAutocompleteProps) {
  const { t } = useLocale();
  const { complexDisplay } = useRequestLabels();
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = getComplexById(value);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return mockComplexes;
    return mockComplexes.filter((complex) => {
      const display = complexDisplay(complex);
      return (
        display.name.toLowerCase().includes(term) ||
        complex.name.toLowerCase().includes(term) ||
        complex.code.toLowerCase().includes(term) ||
        display.city.toLowerCase().includes(term)
      );
    });
  }, [query, complexDisplay]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const selectComplex = (id: string) => {
    onChange(id);
    setQuery("");
    setOpen(false);
    setActiveIndex(0);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
      return;
    }

    if (event.key === "Enter") {
      const activeComplex = results[activeIndex];
      if (open && activeComplex) {
        event.preventDefault();
        selectComplex(activeComplex.id);
      }
      return;
    }

    if (event.key === "Escape") {
      setOpen(false);
    }
  };

  if (selected) {
    const display = complexDisplay(selected);
    return (
      <div className="flex flex-col gap-3 rounded-lg border bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border bg-background">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold">{display.name}</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {t("wizard.summary.complexMeta", { code: selected.code, city: display.city })} —{" "}
              {display.units}
            </p>
          </div>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => onChange("")}>
          {t("wizard.complex.change")}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-1.5" ref={containerRef}>
      <Label htmlFor={`${listboxId}-input`}>{t("wizard.complex.searchLabel")}</Label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          id={`${listboxId}-input`}
          role="combobox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            open && results[activeIndex] ? `${listboxId}-${results[activeIndex].id}` : undefined
          }
          aria-invalid={invalid}
          aria-describedby={describedBy}
          autoComplete="off"
          placeholder={t("wizard.complex.searchPlaceholder")}
          className="ps-9"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={onBlur}
          onKeyDown={handleKeyDown}
        />
      </div>

      {open ? (
        <div
          id={listboxId}
          role="listbox"
          aria-label={t("wizard.complex.listAria")}
          className="relative z-20 mt-1 max-h-60 overflow-y-auto rounded-md border bg-popover p-1 shadow-sm"
        >
          {results.length > 0 ? (
            results.map((complex, index) => {
              const display = complexDisplay(complex);
              return (
                <button
                  key={complex.id}
                  type="button"
                  id={`${listboxId}-${complex.id}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => selectComplex(complex.id)}
                  className={cn(
                    "flex w-full flex-col items-start gap-0.5 rounded-sm px-3 py-2 text-start text-sm",
                    index === activeIndex ? "bg-accent text-accent-foreground" : "hover:bg-accent/60",
                  )}
                >
                  <span className="font-medium">{display.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {complex.code} — {display.city}
                  </span>
                </button>
              );
            })
          ) : (
            <p className="px-3 py-2 text-sm text-muted-foreground">{t("wizard.complex.noResults")}</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
