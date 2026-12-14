"use client";

import { useState } from "react";
import { SITE } from "@/lib/program";

const NAV = [
  { href: "/proqram", label: "Proqram" },
  { href: "/qiymetlendirme", label: "Pulsuz qiymətləndirmə" },
  { href: "/neticeler", label: "Nəticələr" },
  { href: "/reyler", label: "Ailə rəyləri" },
  { href: "/elaqe", label: "Əlaqə" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="/" className="flex items-center gap-3">
          <span className="brand-gradient flex h-10 w-10 items-center justify-center rounded-xl text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h2l2-6 3 14 3-9 2 4h6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-ink">SAS-Boost</span>
            <span className="block text-[11px] font-semibold tracking-wide text-ink-soft/70 uppercase">
              Dinləti proqramı
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-ink-soft transition hover:text-brand"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/portal"
            className="text-sm font-semibold text-ink-soft transition hover:text-brand"
          >
            Valideyn portalı
          </a>
          <a
            href="/muraciet"
            className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
          >
            Müraciət et
          </a>
        </nav>

        <button
          type="button"
          aria-label="Menyu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/10 text-ink lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open ? (
        <div className="border-t border-ink/5 bg-white lg:hidden">
          <nav className="mx-auto flex w-full max-w-6xl flex-col px-4 py-2 sm:px-6">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-b border-ink/5 py-3 text-sm font-semibold text-ink-soft"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/portal"
              className="border-b border-ink/5 py-3 text-sm font-semibold text-ink-soft"
              onClick={() => setOpen(false)}
            >
              Valideyn portalı
            </a>
            <a
              href="/muraciet"
              className="my-3 rounded-xl bg-brand px-5 py-3 text-center text-sm font-bold text-white"
              onClick={() => setOpen(false)}
            >
              Müraciət et
            </a>
            <a href={SITE.phoneHref} className="pb-3 text-sm font-bold text-brand-dark">
              {SITE.phone}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
