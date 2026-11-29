"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { BoardImage } from "@/features/catalog/components/board-image";
import { useCatalogLabels } from "@/features/catalog/display";
import type { Board } from "@/features/catalog/types";
import { useLocale } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface BoardCardProps {
  board: Board;
  priority?: boolean;
  className?: string;
}

export function BoardCard({ board, priority, className }: BoardCardProps) {
  const { t, dir } = useLocale();
  const { typeLabel, compatibilityLabel, boardDisplay } = useCatalogLabels();
  const details = boardDisplay(board);
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <SpotlightCard
      href={`/boards/${board.id}`}
      className={cn(
        "flex flex-col overflow-hidden rounded-lg border bg-card transition-colors hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
    >
      <div className="relative">
        <BoardImage alt={t("boards.card.imageAlt", { name: details.name })} priority={priority} />
        <Badge variant="secondary" className="absolute start-3 top-3 bg-background/95">
          {typeLabel(board.type)}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-muted-foreground">{details.brand}</p>
        <h3 className="mt-1 text-base font-semibold leading-7">{details.name}</h3>
        <p className="mt-0.5 text-xs tracking-wide text-muted-foreground" dir="ltr">
          {board.partNumber}
        </p>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
          {details.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {board.compatibility.map((item) => (
            <Badge key={item} variant="outline" className="font-normal">
              {compatibilityLabel(item)}
            </Badge>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t pt-4 text-xs">
          <span className="font-medium text-muted-foreground">{t("boards.card.price")}</span>
          <span className="inline-flex items-center gap-1 font-medium text-foreground group-hover:text-brand">
            {t("boards.card.details")}
            <NextIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </SpotlightCard>
  );
}
