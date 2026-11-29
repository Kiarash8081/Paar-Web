"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, ChevronDown, ExternalLink, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { asset } from "@/lib/asset";
import { useLocale } from "@/lib/i18n/provider";

export function HeroSection() {
  const { t, dictionary, dir } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const relatedSites = dictionary.home.relatedSites;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    setIsPlaying(!video.paused);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) video.pause();

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;
      const height = section.offsetHeight || 1;
      const progress = Math.min(Math.max(window.scrollY / (height * 0.85), 0), 1);

      if (videoRef.current) videoRef.current.style.opacity = String(1 - progress * 0.95);
      if (scrimRef.current) scrimRef.current.style.opacity = String(1 - progress * 0.7);
      if (contentRef.current) {
        contentRef.current.style.transform = `translate3d(0, ${progress * -28}px, 0)`;
        contentRef.current.style.opacity = String(1 - progress * 0.55);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-slate-950 text-white"
    >
      <video
        ref={videoRef}
        className="hero-media"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={asset("/media/hero-poster.png")}
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src={asset("/media/hero-paarlift.mp4")} type="video/mp4" />
      </video>
      <div ref={scrimRef} className="hero-scrim" aria-hidden="true" />

      <div
        ref={contentRef}
        className="container relative z-10 flex flex-1 flex-col justify-between gap-8 pb-8 pt-8 duration-150"
      >
        <div className="animate-fade-in flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 text-xs font-bold text-brand-foreground transition-colors hover:bg-brand/90"
            >
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {t("home.knowledgeBadge")}
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/40 px-3 py-1 text-xs font-medium text-slate-100 backdrop-blur">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              {t("home.videoBadge")}
            </span>
          </div>
          <button
            type="button"
            onClick={togglePlayback}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-slate-950/40 text-white backdrop-blur transition-colors hover:bg-slate-950/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            aria-label={isPlaying ? t("home.videoPause") : t("home.videoPlay")}
            title={isPlaying ? t("home.videoPause") : t("home.videoPlay")}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="max-w-3xl">
          <p className="animate-fade-in flex items-center gap-3 text-xs font-medium text-slate-200">
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            {t("home.eyebrow")}
          </p>

          <h1
            id="hero-heading"
            className="text-shadow-hero animate-fade-up mt-5 text-[2.5rem] font-extrabold leading-[1.2] tracking-tight sm:text-5xl lg:text-[4.25rem] lg:leading-[1.12]"
          >
            <span className="block">{t("home.titleLine1")}</span>
            <span className="block text-brand">{t("home.titleLine2")}</span>
          </h1>

          <p className="animate-fade-up mt-5 max-w-xl text-base leading-8 text-slate-200 [animation-delay:120ms] sm:text-lg">
            {t("home.subtitle")}
          </p>

          <div className="animate-fade-up mt-7 flex flex-col gap-3 [animation-delay:220ms] sm:flex-row">
            <Button asChild variant="brand" size="lg" className="w-full sm:w-auto">
              <Link href="/contact-us">
                {t("home.startCta")}
                <NextIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white sm:w-auto"
            >
              <Link href="/projects">{t("home.aboutCta")}</Link>
            </Button>
          </div>
        </div>

        <div className="animate-fade-up space-y-5 [animation-delay:340ms]">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            <div className="rounded-xl border border-white/20 bg-slate-950/35 px-4 py-4 backdrop-blur-md sm:px-5 sm:py-5">
              <p className="text-[11px] font-medium text-slate-300">{dictionary.home.stats[0]?.label}</p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {dictionary.home.stats[0]?.value}
              </p>
              <p className="mt-2 text-[12px] leading-6 text-slate-400">{dictionary.home.stats[0]?.note}</p>
            </div>

            <div className="rounded-xl border border-white/20 bg-slate-950/35 px-4 py-4 backdrop-blur-md sm:px-5 sm:py-5">
              <p className="text-[11px] font-medium text-slate-300">{dictionary.home.stats[1]?.label}</p>
              <div className="mt-3 flex flex-col gap-2">
                {relatedSites.map((site) => (
                  <a
                    key={site.href}
                    href={site.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white transition-colors hover:border-brand/50 hover:bg-brand/15"
                  >
                    <span dir="ltr">{site.href.replace(/^https?:\/\//, "")}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 transition-colors group-hover:text-brand" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <a
            href="#home-content"
            className="mx-auto inline-flex items-center gap-1 text-xs font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            {t("home.scrollHint")}
            <ChevronDown className="h-4 w-4 animate-scroll-hint" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
