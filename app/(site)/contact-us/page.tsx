import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Clock, Mail, MapPin, Phone, Printer, ShieldAlert, Smartphone, Wrench } from "lucide-react";
import { ContactForm } from "@/features/contact/components/contact-form";
import { getContacts } from "@/lib/db";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "اطلاعات تماس دفتر مرکزی، مرکز خدمات پار سرویس و پشتیبانی شبانه‌روزی پارلیفت، شرکت دانش‌بنیان سیستم کنترل آسانسور.",
  alternates: { canonical: "/contact-us" },
  openGraph: pageOpenGraph({
    title: "تماس با پارلیفت",
    description:
      "شماره تماس دفتر مرکزی، واحد فروش، مرکز خدمات پار سرویس و پشتیبانی شبانه‌روزی شرکت دانش‌بنیان پارلیفت.",
    path: "/contact-us",
  }),
};

export default function ContactPage() {
  const contacts = getContacts();
  const phone = contacts.phone ?? "79364000";
  const sales = contacts.phone_sales ?? "104-107";
  const fax = contacts.fax ?? "79364333";
  const email = contacts.email ?? "info@paarlift.com";
  const servicePhone = contacts.service_phone ?? "//79571000//";
  const nightPhone = contacts.service_night ?? "//02122976089//";
  const agencyPhone = contacts.agency_phone ?? "//02122971680//";

  return (
    <div className="container py-10 md:py-14">
      <nav aria-label="مسیر صفحه" className="text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-brand">
              خانه
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            تماس با ما
          </li>
        </ol>
      </nav>

      <header className="mt-6 max-w-2xl">
        <h1 className="text-2xl font-bold md:text-4xl">تماس با ما</h1>
        <p className="mt-4 text-sm leading-8 text-muted-foreground md:text-base">
          برای مشاوره فنی، پشتیبانی، فروش و خدمات پس از فروش از راه‌های زیر با پارلیفت در ارتباط
          باشید. پشتیبانی فنی به‌صورت شبانه‌روزی پاسخ‌گوی شماست.
        </p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          <section aria-labelledby="hq" className="rounded-xl border bg-card p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Building2 className="h-5 w-5 text-brand" aria-hidden="true" />
              </span>
              <h2 id="hq" className="text-base font-bold">
                دفتر مرکزی
              </h2>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="leading-7">
                  {contacts.address ??
                    "تهران، میدان هروی، خیابان موسوی، روبروی خیابان شمشاد، پلاک ۱۴، مجتمع تجاری هدیش، طبقه ۵ اداری، واحد ۵۱۱"}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  تلفن:{" "}
                  <a href={`tel:021${phone}`} dir="ltr" className="tabular-nums text-foreground hover:text-brand">
                    021-{phone}
                  </a>{" "}
                  · واحد فروش: <span className="tabular-nums" dir="ltr">{sales}</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Printer className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  فکس:{" "}
                  <a href={`tel:021${fax}`} dir="ltr" className="tabular-nums text-foreground hover:text-brand">
                    021-{fax}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <a href={`mailto:${email}`} dir="ltr" className="text-foreground hover:text-brand">
                  {email}
                </a>
              </li>
            </ul>
          </section>

          <section aria-labelledby="service" className="rounded-xl border bg-card p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <Wrench className="h-5 w-5 text-brand" aria-hidden="true" />
              </span>
              <h2 id="service" className="text-base font-bold">
                پار سرویس — مرکز خدمات
              </h2>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="leading-7">
                  {contacts.service_address ??
                    "خیابان استاد حسن بنا شمالی، نرسیده به میدان شریفی، نبش خیابان فرزاد، پلاک ۲، مجتمع نارین، ورودی B، طبقه دوم"}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  تلفن:{" "}
                  <a href={`tel:${servicePhone}`} dir="ltr" className="tabular-nums text-foreground hover:text-brand">
                    {servicePhone}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  شیفت شب تا ساعت ۲۴:{" "}
                  <a href={`tel:${nightPhone}`} dir="ltr" className="tabular-nums text-foreground hover:text-brand">
                    {nightPhone}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  نمایندگی‌های فروش و خدمات پس از فروش:{" "}
                  <a href={`tel:${agencyPhone}`} dir="ltr" className="tabular-nums text-foreground hover:text-brand">
                    {agencyPhone}
                  </a>
                </span>
              </li>
            </ul>
          </section>

          <section
            aria-labelledby="complaints"
            className="flex items-start gap-3 rounded-xl border border-brand/25 bg-brand/5 p-5 text-sm"
          >
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
            <p className="leading-7 text-muted-foreground">
              <strong id="complaints" className="text-foreground">
                ثبت شکایات:
              </strong>{" "}
              کاربر گرامی، لطفاً جهت ثبت شکایات با شماره{" "}
              <a href={`tel:021${phone}`} dir="ltr" className="tabular-nums font-semibold text-brand">
                021-{phone}
              </a>{" "}
              تماس حاصل فرمایید.
            </p>
          </section>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/agencies"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              نمایندگی‌های ما
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center gap-2 rounded-md border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
            >
              خدمات پشتیبانی ۲۴ ساعته
            </Link>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}