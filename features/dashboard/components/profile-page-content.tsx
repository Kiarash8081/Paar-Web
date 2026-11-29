"use client";

import Link from "next/link";
import { Info, LogOut, UserRound } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { useLocale } from "@/lib/i18n/provider";

export function ProfilePageContent() {
  const { t, dictionary } = useLocale();
  const profile = dictionary.profile;

  const profileFields = [
    { key: "name", label: profile.fields.name, value: profile.values.name },
    { key: "email", label: profile.fields.email, value: profile.values.email },
    { key: "role", label: profile.fields.role, value: profile.values.role },
    { key: "account", label: profile.fields.account, value: profile.values.account },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title={profile.title} description={profile.description} />

      <div className="max-w-2xl space-y-6">
        <section className="rounded-lg border bg-card p-6" aria-labelledby="profile-info">
          <div className="flex items-center gap-4">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground"
              aria-hidden="true"
            >
              {dictionary.dashboard.sidebar.userInitials}
            </span>
            <div className="min-w-0">
              <h2 id="profile-info" className="text-base font-semibold">
                {profile.values.name}
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">{profile.subtitle}</p>
            </div>
            <Badge variant="outline" className="ms-auto">
              {t("common.demo")}
            </Badge>
          </div>

          <dl className="mt-6 space-y-4 border-t pt-5 text-sm">
            {profileFields.map((field) => (
              <div key={field.key} className="flex items-start justify-between gap-4">
                <dt className="text-muted-foreground">{field.label}</dt>
                <dd
                  className="text-end font-medium"
                  dir={field.key === "email" ? "ltr" : undefined}
                >
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-2 border-t pt-5">
            <Button type="button" variant="outline" disabled>
              <UserRound className="h-4 w-4" aria-hidden="true" />
              {profile.edit}
            </Button>
            <Button asChild variant="ghost">
              <Link href="/login">
                <LogOut className="h-4 w-4" aria-hidden="true" />
                {profile.logout}
              </Link>
            </Button>
          </div>
        </section>

        <Alert variant="info">
          <Info aria-hidden="true" />
          <AlertTitle>{profile.alertTitle}</AlertTitle>
          <AlertDescription>{profile.alertDescription}</AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
