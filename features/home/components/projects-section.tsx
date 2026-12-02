"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { asset } from "@/lib/asset";
import { projectMedia } from "@/lib/showcase";
import { useLocale } from "@/lib/i18n/provider";

export function ProjectsSection() {
  const { dictionary, dir } = useLocale();
  const stage = dictionary.home.stage;
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <section aria-labelledby="projects-heading" className="bg-background">
      <div className="container flex flex-col gap-4 py-12 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-6 md:py-16">
        <div>
          <p className="text-[13px] font-semibold tracking-wide text-brand sm:text-xs">
            {stage.projectsEyebrow}
          </p>
          <h2
            id="projects-heading"
            className="mt-3 max-w-xl text-[1.75rem] font-semibold leading-snug tracking-tight sm:text-3xl md:text-4xl"
          >
            {stage.projectsTitle}
          </h2>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[15px] font-medium hover:text-brand sm:text-sm"
        >
          {stage.projectsLink}
          <NextIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {stage.projects.map((project, index) => {
          const image = projectMedia[index];
          if (!image) return null;
          return (
            <Link
              key={project.name}
              href="/projects"
              className="group relative isolate min-h-64 overflow-hidden bg-slate-900 text-white sm:min-h-72"
            >
              <Image
                src={asset(image)}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs text-white/75">{project.place}</p>
                <h3 className="mt-1.5 text-lg font-semibold sm:text-xl">{project.name}</h3>
                <p className="mt-1.5 text-[15px] leading-6 text-white/85 sm:text-sm">{project.note}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
