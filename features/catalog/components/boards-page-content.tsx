"use client";

import { PageHeader } from "@/components/shared/page-header";
import { CatalogView } from "@/features/catalog/components/catalog-view";
import { mockBoards } from "@/features/catalog/mock-data";
import { useLocale } from "@/lib/i18n/provider";

export function BoardsPageContent() {
  const { t, fmtNumber } = useLocale();

  return (
    <div className="container space-y-6 py-8 sm:space-y-8 sm:py-10 md:py-14">
      <PageHeader
        title={t("boards.title")}
        description={t("boards.description")}
        breadcrumb={[{ label: t("boards.home"), href: "/" }, { label: t("nav.boards") }]}
        actions={
          <p className="text-sm text-muted-foreground">
            {t("boards.count", { count: fmtNumber(mockBoards.length) })}
          </p>
        }
      />
      <CatalogView boards={mockBoards} />
    </div>
  );
}
