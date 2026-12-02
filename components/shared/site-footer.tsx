"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Clock, Mail, MapPin, Network, Phone, Smartphone, Wrench } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { asset } from "@/lib/asset";
import { normalizeHref } from "@/lib/catalog";
import { site } from "@/lib/site";
import type { ContactMap, MenuGroup } from "@/lib/db";

interface SiteFooterProps {
  menu: MenuGroup[];
  contacts: ContactMap;
}

export function SiteFooter({ menu, contacts }: SiteFooterProps) {
  const products = menu.find((group) => group.children.length > 0);
  const quickLinks = menu.filter((group) => !group.children.length);
  const phone = contacts.phone ?? "79364000";
  const email = contacts.email ?? site.email;
  const servicePhone = contacts.service_phone ?? "79571000";
  const nightPhone = contacts.service_night ?? "02122976089";

  return (
    <footer className="bg-primary text-slate-300">
      <div className="container py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.1fr_1.1fr]">
          <div className="space-y-5">
            <Link href="/" aria-label="صفحه اصلی" className="inline-block rounded-md">
              <Logo tone="dark" />
            </Link>
            <p className="max-w-sm text-[15px] leading-7 text-slate-400 sm:text-sm">
              شرکت دانش‌بنیان پارلیفت؛ طراحی و تولید تابلو فرمان، موتور و سیستم‌های کنترل آسانسور با
              مهندسی داخلی و استاندارد اروپایی، همراه با پشتیبانی فنی سراسری.
            </p>
            <Link
              href="/about-us"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold text-white transition-colors hover:bg-white/15"
            >
              <BadgeCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              دانش‌بنیان · ساخت ایران
            </Link>
            <div className="w-fit rounded-lg bg-white p-2.5">
              <Image
                src={asset("/brand/paarlift-footer-logos.png")}
                alt="نشان‌های پارلیفت"
                width={259}
                height={99}
                className="h-auto w-[220px]"
              />
            </div>
          </div>

          <nav aria-labelledby="footer-quick">
            <h2 id="footer-quick" className="text-sm font-semibold text-white">
              دسترسی سریع
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/" className="text-sm text-slate-400 transition-colors hover:text-white">
                  صفحه اصلی
                </Link>
              </li>
              {quickLinks.map((group) => (
                <li key={group.href}>
                  <Link
                    href={normalizeHref(group.href)}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {group.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/login" className="text-sm text-slate-400 transition-colors hover:text-white">
                  ورود به حساب
                </Link>
              </li>
              <li>
                <Link
                  href="/site-map"
                  className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Network className="h-3.5 w-3.5" aria-hidden="true" />
                  نقشه کامل سایت
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-products">
            <h2 id="footer-products" className="text-sm font-semibold text-white">
              محصولات
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5">
              {(products?.children ?? []).map((child) => (
                <li key={child.href}>
                  <Link
                    href={normalizeHref(child.href)}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
              {products ? (
                <li className="col-span-2 border-t border-white/10 pt-3">
                  <Link
                    href={normalizeHref(products.href)}
                    className="text-sm font-medium text-brand transition-colors hover:text-white"
                  >
                    همه محصولات
                  </Link>
                </li>
              ) : null}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-white">تماس با ما</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <p className="text-[11px] text-slate-500">تلفن دفتر مرکزی ({contacts.phone_sales ?? "104-107"})</p>
                  <a
                    href={`tel:${phone.replace(/-/g, "")}`}
                    dir="ltr"
                    className="tabular-nums text-slate-300 transition-colors hover:text-white"
                  >
                    021-{phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <p className="text-[11px] text-slate-500">تلفن همراه پشتیبانی</p>
                  <a
                    href={`tel:${servicePhone}`}
                    dir="ltr"
                    className="tabular-nums text-slate-300 transition-colors hover:text-white"
                  >
                    {servicePhone}
                  </a>
                  <a
                    href={`tel:${nightPhone}`}
                    dir="ltr"
                    className="ms-3 tabular-nums text-slate-400 transition-colors hover:text-white"
                  >
                    {nightPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <p className="text-[11px] text-slate-500">ایمیل</p>
                  <a
                    href={`mailto:${email}`}
                    dir="ltr"
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <p className="text-[11px] text-slate-500">دفتر مرکزی</p>
                  <p className="leading-6 text-slate-300">{contacts.address ?? site.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <p className="text-[11px] text-slate-500">مرکز خدمات</p>
                  <p className="leading-6 text-slate-300">
                    {contacts.service_address ?? site.serviceAddress}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <p className="text-[11px] text-slate-500">پشتیبانی شبانه‌روزی</p>
                  <p className="text-slate-300">۲۴ ساعت، ۷ روز هفته</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.name} — تمامی حقوق محفوظ است.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/site-map" className="transition-colors hover:text-white">
              نقشه سایت
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-white">
              قوانین و مقررات
            </Link>
            <a
              href="https://paarservice.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              dir="ltr"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              paarservice.com
            </a>
            <a
              href="https://emsapp.ir"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              dir="ltr"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              emsapp.ir
            </a>
            <a
              href={contacts.website ?? site.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              dir="ltr"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              paarlift.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}