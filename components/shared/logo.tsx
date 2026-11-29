"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  tone?: "light" | "dark";
  showWordmark?: boolean;
  priority?: boolean;
}

export function Logo({ className, tone = "light", showWordmark = true, priority = false }: LogoProps) {
  const { t } = useLocale();
  const alt = t("brand.name");

  if (!showWordmark) {
    return (
      <span
        className={cn(
          "relative inline-flex h-10 w-10 shrink-0 overflow-hidden rounded-md bg-white ring-1 ring-border",
          className,
        )}
      >
        <Image
          src={asset(site.logo)}
          alt={alt}
          width={228}
          height={70}
          priority={priority}
          className="absolute end-0 top-1/2 h-8 w-auto max-w-none -translate-y-1/2"
        />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center",
        tone === "dark" && "rounded-lg bg-white px-2.5 py-1.5 ring-1 ring-white/20",
        className,
      )}
    >
      <Image
        src={asset(site.logo)}
        alt={alt}
        width={228}
        height={70}
        priority={priority}
        className="h-8 w-auto sm:h-9"
      />
    </span>
  );
}
