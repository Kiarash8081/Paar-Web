"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { BoardCard } from "@/features/catalog/components/board-card";
import {
  CatalogFiltersPanel,
  defaultCatalogFilters,
  type CatalogFilters,
} from "@/features/catalog/components/catalog-filters";
import { useCatalogLabels } from "@/features/catalog/display";
import type { Board, Compatibility } from "@/features/catalog/types";
import { useLocale } from "@/lib/i18n/provider";

const PAGE_SIZE = 6;

interface CatalogViewProps {
  boards: Board[];
}

export function CatalogView({ boards }: CatalogViewProps) {
  const { t, locale, fmtNumber, dir } = useLocale();
  const { typeLabel, boardDisplay } = useCatalogLabels();
  const [filters, setFilters] = useState<CatalogFilters>(defaultCatalogFilters);
  const [page, setPage] = useState(1);

  const collator = useMemo(() => new Intl.Collator(locale), [locale]);
  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const hasActiveFilters =
    filters.query.trim().length > 0 ||
    filters.brand !== "all" ||
    filters.type !== "all" ||
    filters.compatibility !== "all" ||
    filters.sort !== "default";

  // فیلترها صرفاً روی State محلی اعمال می‌شوند؛ در نسخه نهایی این کار توسط API انجام می‌شود.
  const filteredBoards = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    const result = boards.filter((board) => {
      const display = boardDisplay(board);
      const matchesQuery =
        query.length === 0 ||
        [display.name, display.brand, board.name, board.brand, board.partNumber].some((value) =>
          value.toLowerCase().includes(query),
        );

      const matchesBrand = filters.brand === "all" || board.brand === filters.brand;
      const matchesType = filters.type === "all" || board.type === filters.type;
      const matchesCompatibility =
        filters.compatibility === "all" ||
        board.compatibility.includes(filters.compatibility as Compatibility) ||
        board.compatibility.includes("universal");

      return matchesQuery && matchesBrand && matchesType && matchesCompatibility;
    });

    if (filters.sort === "default") return result;

    return [...result].sort((a, b) => {
      const displayA = boardDisplay(a);
      const displayB = boardDisplay(b);
      if (filters.sort === "brand") return collator.compare(displayA.brand, displayB.brand);
      if (filters.sort === "type") return collator.compare(typeLabel(a.type), typeLabel(b.type));
      return collator.compare(displayA.name, displayB.name);
    });
  }, [boards, filters, collator, boardDisplay, typeLabel]);

  const totalPages = Math.max(1, Math.ceil(filteredBoards.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleBoards = filteredBoards.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [filters, locale]);

  const updateFilters = (patch: Partial<CatalogFilters>) => {
    setFilters((previous) => ({ ...previous, ...patch }));
  };

  return (
    <div className="space-y-6">
      <CatalogFiltersPanel
        value={filters}
        resultCount={filteredBoards.length}
        hasActiveFilters={hasActiveFilters}
        onChange={updateFilters}
        onReset={() => setFilters(defaultCatalogFilters)}
      />

      {visibleBoards.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleBoards.map((board) => (
            <BoardCard key={board.id} board={board} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={SearchX}
          title={t("boards.emptyTitle")}
          description={t("boards.emptyDescription")}
          action={
            <Button variant="outline" onClick={() => setFilters(defaultCatalogFilters)}>
              {t("common.removeFilters")}
            </Button>
          }
        />
      )}

      {totalPages > 1 ? (
        <nav aria-label={t("boards.paginationAria")} className="flex items-center justify-center gap-1 pt-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={t("boards.pagePrev")}
            disabled={currentPage === 1}
            onClick={() => setPage(Math.max(1, currentPage - 1))}
          >
            <PrevIcon className="h-4 w-4" aria-hidden="true" />
          </Button>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
            <Button
              key={pageNumber}
              type="button"
              variant={pageNumber === currentPage ? "default" : "ghost"}
              size="icon"
              aria-label={t("boards.pageNumber", { number: fmtNumber(pageNumber) })}
              aria-current={pageNumber === currentPage ? "page" : undefined}
              onClick={() => setPage(pageNumber)}
            >
              {fmtNumber(pageNumber)}
            </Button>
          ))}

          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={t("boards.pageNext")}
            disabled={currentPage === totalPages}
            onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
          >
            <NextIcon className="h-4 w-4" aria-hidden="true" />
          </Button>
        </nav>
      ) : null}
    </div>
  );
}
