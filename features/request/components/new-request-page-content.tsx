"use client";

import { PageHeader } from "@/components/shared/page-header";
import { RequestWizard } from "@/features/request/components/request-wizard";
import { useLocale } from "@/lib/i18n/provider";

export function NewRequestPageContent() {
  const { t } = useLocale();

  return (
    <div className="container max-w-5xl space-y-6 py-8 sm:space-y-8 sm:py-10 md:py-14">
      <PageHeader
        title={t("wizard.pageTitle")}
        description={t("wizard.pageDescription")}
        breadcrumb={[
          { label: t("nav.home"), href: "/" },
          { label: t("nav.boards"), href: "/boards" },
          { label: t("wizard.pageTitle") },
        ]}
      />
      <RequestWizard />
    </div>
  );
}
