"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { formatNumber } from "@/lib/format";

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

function toLatinNumber(value: string): number {
  const latin = value.replace(/[۰-۹]/g, (digit) =>
    String(PERSIAN_DIGITS.indexOf(digit)),
  );
  return Number.parseInt(latin, 10);
}

interface AnimatedCounterProps {
  value: string | number;
  locale?: Locale;
  duration?: number;
  className?: string;
}

/**
 * مقدار نهایی روی سرور رندر می‌شود تا Hydration Mismatch رخ ندهد؛
 * شمارش از صفر فقط پس از مانت و در صورت فعال بودن حرکت انجام می‌شود.
 */
export function AnimatedCounter({ value, locale = "fa", duration = 900, className }: AnimatedCounterProps) {
  const [display, setDisplay] = useState(() => formatNumber(value, locale));
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const target = toLatinNumber(String(value));
    setDisplay(formatNumber(value, locale));
    if (!Number.isFinite(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(formatNumber(Math.round(target * eased), locale));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [value, duration, locale]);

  return <span className={className}>{display}</span>;
}
