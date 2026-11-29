"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function SpotlightCard({ href, className, children }: SpotlightCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <Link
      href={href}
      onPointerMove={handlePointerMove}
      className={cn("group relative", className)}
    >
      <span
        aria-hidden="true"
        className="spotlight pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      {children}
    </Link>
  );
}
