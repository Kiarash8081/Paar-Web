"use client";

import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { projectMedia } from "@/lib/showcase";
import { useLocale } from "@/lib/i18n/provider";

export function ProjectsPageContent() {
  const { dictionary, t } = useLocale();
  const stage = dictionary.home.stage;

  return (
    <div className="bg-background">
      <div className="container py-14 md:py-20">
        <nav aria-label={t("common.breadcrumb")} className="text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            {t("nav.home")}
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <span>{stage.projectsEyebrow}</span>
        </nav>
        <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">{stage.projectsTitle}</h1>
        <p className="mt-4 max-w-xl text-sm leading-8 text-muted-foreground">{stage.heroText}</p>
      </div>
      <div className="grid gap-px bg-border sm:grid-cols-2">
        {stage.projects.map((project, index) => {
          const image = projectMedia[index];
          if (!image) return null;
          return (
            <article key={project.name} className="bg-background">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <Image
                  src={asset(image)}
                  alt={project.name}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="px-6 py-6 md:px-8">
                <p className="text-xs text-muted-foreground">{project.place}</p>
                <h2 className="mt-1 text-2xl font-semibold">{project.name}</h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{project.note}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
