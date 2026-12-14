import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE } from "@/lib/program";

export const metadata: Metadata = {
  title: {
    default: `${SITE.title} — Beyin və dinləmə stimullaşdırması`,
    template: "%s | SAS-Boost",
  },
  description:
    "Nöroplastisitə araşdırmalarına əsaslanan dinləti proqramı: dil və danışıq pozğunluqları, autizm spektri, Down sindromu və serbral iflic üçün beyin stimullaşdırması. 3 yaşdan yuxarı uşaqlar və böyüklər.",
  keywords: [
    "dinləti proqramı",
    "autizm",
    "danışıq pozğunluğu",
    "sensory inteqrasiya",
    "nöroplastisitə",
    "SAS-Boost",
    "Bakı",
  ],
  openGraph: {
    title: SITE.title,
    description: SITE.tagline,
    locale: "az_AZ",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="az">
      <body className="min-h-screen bg-cream text-ink antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
