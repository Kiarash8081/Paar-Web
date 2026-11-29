"use client";

import { RotateCcw, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCatalogLabels } from "@/features/catalog/display";
import { boardBrands } from "@/features/catalog/mock-data";
import { boardTypes } from "@/features/catalog/types";
import { useLocale } from "@/lib/i18n/provider";

export type BoardSort = "default" | "name" | "brand" | "type";

export interface CatalogFilters {
  query: string;
  brand: string;
  type: string;
  compatibility: string;
  sort: BoardSort;
}

export const defaultCatalogFilters: CatalogFilters = {
  query: "",
  brand: "all",
  type: "all",
  compatibility: "all",
  sort: "default",
};

interface CatalogFiltersProps {
  value: CatalogFilters;
  resultCount: number;
  hasActiveFilters: boolean;
  onChange: (patch: Partial<CatalogFilters>) => void;
  onReset: () => void;
}

export function CatalogFiltersPanel({
  value,
  resultCount,
  hasActiveFilters,
  onChange,
  onReset,
}: CatalogFiltersProps) {
  const { t, fmtNumber } = useLocale();
  const { typeLabel, compatibilityLabel, brandLabel } = useCatalogLabels();

  return (
    <div className="rounded-lg border bg-card p-4 md:p-5">
      {/* در موبایل فیلترها دوستونه چیده می‌شوند تا بخش جستجو کمتر صفحه را اشغال کند. */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
        <div className="col-span-2 space-y-1.5 lg:col-span-4">
          <Label htmlFor="catalog-search">{t("boards.filters.searchLabel")}</Label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="catalog-search"
              type="search"
              placeholder={t("boards.filters.searchPlaceholder")}
              className="ps-9"
              value={value.query}
              onChange={(event) => onChange({ query: event.target.value })}
            />
          </div>
        </div>

        <div className="space-y-1.5 lg:col-span-2">
          <Label htmlFor="filter-brand">{t("boards.filters.brandLabel")}</Label>
          <Select value={value.brand} onValueChange={(brand) => onChange({ brand })}>
            <SelectTrigger id="filter-brand" aria-label={t("boards.filters.ariaBrand")}>
              <SelectValue placeholder={t("boards.filters.allBrands")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("boards.filters.allBrands")}</SelectItem>
              {boardBrands.map((brand) => (
                <SelectItem key={brand} value={brand}>
                  {brandLabel(brand)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5 lg:col-span-2">
          <Label htmlFor="filter-type">{t("boards.filters.typeLabel")}</Label>
          <Select value={value.type} onValueChange={(type) => onChange({ type })}>
            <SelectTrigger id="filter-type" aria-label={t("boards.filters.ariaType")}>
              <SelectValue placeholder={t("boards.filters.allTypes")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("boards.filters.allTypes")}</SelectItem>
              {boardTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {typeLabel(type)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5 lg:col-span-2">
          <Label htmlFor="filter-compatibility">{t("boards.filters.compatibilityLabel")}</Label>
          <Select
            value={value.compatibility}
            onValueChange={(compatibility) => onChange({ compatibility })}
          >
            <SelectTrigger id="filter-compatibility" aria-label={t("boards.filters.ariaCompatibility")}>
              <SelectValue placeholder={t("common.all")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("common.all")}</SelectItem>
              <SelectItem value="passenger">{compatibilityLabel("passenger")}</SelectItem>
              <SelectItem value="freight">{compatibilityLabel("freight")}</SelectItem>
              <SelectItem value="universal">{compatibilityLabel("universal")}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5 lg:col-span-2">
          <Label htmlFor="sort-boards">{t("boards.filters.sortLabel")}</Label>
          <Select
            value={value.sort}
            onValueChange={(sort) => onChange({ sort: sort as BoardSort })}
          >
            <SelectTrigger id="sort-boards" aria-label={t("boards.filters.ariaSort")}>
              <SelectValue placeholder={t("boards.filters.sortDefault")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">{t("boards.filters.sortDefault")}</SelectItem>
              <SelectItem value="name">{t("boards.filters.sortName")}</SelectItem>
              <SelectItem value="brand">{t("boards.filters.sortBrand")}</SelectItem>
              <SelectItem value="type">{t("boards.filters.sortType")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs text-muted-foreground">
        <p aria-live="polite">
          {resultCount > 0
            ? t("boards.filters.resultFound", { count: fmtNumber(resultCount) })
            : t("boards.filters.noMatch")}
        </p>
        {hasActiveFilters ? (
          <Button type="button" variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {t("common.removeFilters")}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
