import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SkipLink } from "@/components/shared/skip-link";
import { PwaRegister } from "@/components/shared/pwa-register";
import { LocaleProvider } from "@/lib/i18n/provider";
import { ThemeProvider } from "@/lib/theme/theme-provider";
import { site } from "@/lib/site";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const vazirmatn = localFont({
  src: "./fonts/Vazirmatn.woff2",
  variable: "--font-vazirmatn",
  weight: "100 900",
  display: "swap",
  fallback: ["Tahoma", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "پار صنعت صعود | سیستم کنترل آسانسور دانش‌بنیان",
    template: "%s | پار صنعت صعود",
  },
  description:
    "شرکت دانش‌بنیان پار صنعت صعود (پارلیفت)؛ طراحی و تولید تابلو فرمان، موتور و سیستم‌های کنترل آسانسور با مهندسی داخلی، استاندارد EN 81 و پشتیبانی سراسری.",
  applicationName: site.name,
  manifest: `${basePath}/manifest.webmanifest`,
  appleWebApp: {
    capable: true,
    title: "Paarlift",
    statusBarStyle: "default",
  },
  keywords: [
    "پار صنعت صعود",
    "پارلیفت",
    "شرکت دانش‌بنیان آسانسور",
    "تابلو فرمان آسانسور",
    "سیستم کنترل آسانسور",
    "موتور گیرلس",
    "درایو VVVF",
    "TRON3",
    "TRON5",
    "ERU",
    "Green Motion",
    "آسانسور خورشیدی",
    "قطعات آسانسور",
    "تولید ملی آسانسور",
  ],
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "صنعت آسانسور",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "پار صنعت صعود | سیستم کنترل آسانسور دانش‌بنیان",
    description:
      "تابلو فرمان، موتور و سیستم‌های کنترل آسانسور؛ شرکت دانش‌بنیان پارلیفت با مهندسی ایرانی، استاندارد EN 81 و پشتیبانی فنی سراسری.",
    url: site.url,
    locale: "fa_IR",
    images: [
      {
        url: "/media/hero-poster.jpg",
        width: 1200,
        height: 630,
        alt: "پار صنعت صعود؛ سیستم کنترل آسانسور دانش‌بنیان",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "پار صنعت صعود | سیستم کنترل آسانسور دانش‌بنیان",
    description:
      "تابلو فرمان، موتور و سیستم‌های کنترل آسانسور با مهندسی دانش‌بنیان و پشتیبانی ۲۴ ساعته.",
    images: ["/media/hero-poster.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#3e3e3e",
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable} suppressHydrationWarning>
      <head>
        {/* باید پیش از رندر اولیه اجرا شود تا پوسته و زبان ذخیره‌شده بدون فلش اعمال شوند. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src={`${basePath}/prefs-init.js`} />
        <link rel="apple-touch-icon" href={`${basePath}/brand/paarlift-logo-red.png`} />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <LocaleProvider>
            <SkipLink />
            {children}
            <PwaRegister />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
