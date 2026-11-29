"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { CtaSection } from "@/components/shared/cta-section";
import { BoardCard } from "@/features/catalog/components/board-card";
import { BoardImage } from "@/features/catalog/components/board-image";
import { useCatalogLabels } from "@/features/catalog/display";
import { getSimilarBoards } from "@/features/catalog/mock-data";
import type { Board, StockStatus } from "@/features/catalog/types";
import { useLocale } from "@/lib/i18n/provider";

const stockBadgeVariant: Record<StockStatus, "success" | "warning" | "secondary"> = {
  available: "success",
  limited: "warning",
  unknown: "secondary",
};

export function BoardDetailContent({ board }: { board: Board }) {
  const { t } = useLocale();
  const { typeLabel, compatibilityLabel, stockLabel, boardDisplay } = useCatalogLabels();
  const display = boardDisplay(board);
  const similarBoards = getSimilarBoards(board);

  return (
    <div className="container space-y-10 py-8 sm:space-y-12 sm:py-10 md:py-14">
      <PageHeader
        title={display.name}
        description={display.description}
        breadcrumb={[
          { label: t("boards.home"), href: "/" },
          { label: t("nav.boards"), href: "/boards" },
          { label: display.name },
        ]}
        actions={
          <>
            <Badge variant="outline">{t("boards.detail.demoBadge")}</Badge>
            <Button asChild variant="brand">
              <Link href="/requests/new">{t("boards.detail.requestCta")}</Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="overflow-hidden rounded-lg border bg-card lg:col-span-2">
          <BoardImage alt={t("boards.card.imageAlt", { name: display.name })} priority />
          <p className="border-t p-4 text-xs leading-5 text-muted-foreground">
            {t("boards.detail.imageNote")}
          </p>
        </div>

        <div className="rounded-lg border bg-card p-5 sm:p-6 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">{t("boards.detail.infoTitle")}</h2>
            <Badge variant="secondary">{typeLabel(board.type)}</Badge>
          </div>

          <dl className="mt-5 grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
            <div className="space-y-1">
              <dt className="text-muted-foreground">{t("common.brand")}</dt>
              <dd className="font-medium">{display.brand}</dd>
            </div>
            <div className="space-y-1">
              <dt className="text-muted-foreground">{t("common.partNumber")}</dt>
              <dd className="font-medium" dir="ltr">
                {board.partNumber}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-muted-foreground">{t("common.compatibility")}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {board.compatibility.map((item) => (
                  <Badge key={item} variant="outline" className="font-normal">
                    {compatibilityLabel(item)}
                  </Badge>
                ))}
              </dd>
            </div>
            <div className="space-y-1">
              <dt className="text-muted-foreground">{t("boards.detail.stockLabel")}</dt>
              <dd>
                <Badge variant={stockBadgeVariant[board.stock]}>{stockLabel(board.stock)}</Badge>
              </dd>
            </div>
          </dl>

          <h3 className="mt-6 border-t pt-5 text-sm font-semibold">
            {t("boards.detail.featuresTitle")}
          </h3>
          <ul className="mt-3 space-y-2.5">
            {display.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t pt-5">
            <Button asChild variant="brand" className="w-full">
              <Link href="/requests/new">{t("boards.detail.submitCta")}</Link>
            </Button>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              {t("boards.detail.priceNote")}
            </p>
          </div>
        </div>
      </div>

      <section aria-labelledby="specs-heading" className="space-y-4">
        <div className="flex items-end justify-between gap-2">
          <h2 id="specs-heading" className="text-xl font-bold tracking-tight">
            {t("boards.detail.specsTitle")}
          </h2>
          <span className="text-xs text-muted-foreground">{t("boards.detail.sampleValues")}</span>
        </div>
        <dl className="grid gap-x-10 sm:grid-cols-2">
          {display.specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center justify-between gap-4 border-b py-3 text-sm"
            >
              <dt className="text-muted-foreground">{spec.label}</dt>
              <dd className="font-medium">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {similarBoards.length > 0 ? (
        <section aria-labelledby="similar-heading" className="space-y-5">
          <div className="flex items-end justify-between gap-2">
            <h2 id="similar-heading" className="text-xl font-bold tracking-tight">
              {t("boards.detail.similarTitle")}
            </h2>
            <Link
              href="/boards"
              className="rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t("boards.detail.allBoards")}
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similarBoards.map((item) => (
              <BoardCard key={item.id} board={item} />
            ))}
          </div>
        </section>
      ) : null}

      <CtaSection />
    </div>
  );
}
