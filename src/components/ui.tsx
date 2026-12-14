import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Badge({
  children,
  tone = "brand",
}: {
  children: ReactNode;
  tone?: "brand" | "amber" | "ink" | "soft";
}) {
  const tones = {
    brand: "bg-brand-light text-brand-dark",
    amber: "bg-amber-100 text-amber-800",
    ink: "bg-ink/90 text-white",
    soft: "bg-white text-ink-soft border border-ink/10",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} mb-10`}>
      {eyebrow ? (
        <p className={`mb-3 text-sm font-bold tracking-[0.2em] uppercase ${light ? "text-amber-soft" : "text-brand"}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl ${light ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/80" : "text-ink-soft/85"}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`card-shadow rounded-2xl border border-ink/5 bg-white p-6 ${className}`}>{children}</div>
  );
}

export function Stat({
  value,
  label,
  note,
  tone = "brand",
}: {
  value: string;
  label: string;
  note?: string;
  tone?: "brand" | "ink";
}) {
  return (
    <div className="rounded-2xl border border-ink/5 bg-white p-5 text-center card-shadow">
      <p
        className={`text-3xl font-extrabold tracking-tight ${tone === "brand" ? "text-brand" : "text-ink"}`}
      >
        {value}
      </p>
      <p className="mt-1 text-sm font-semibold text-ink">{label}</p>
      {note ? <p className="mt-1 text-xs text-ink-soft/70">{note}</p> : null}
    </div>
  );
}

export function Bar({ value, max = 100, label }: { value: number; max?: number; label?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs font-semibold text-ink-soft">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink/8">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand to-amber-soft"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`text-amber-500 ${className}`} aria-label={`${rating} / 5`}>
      {"★★★★★".slice(0, rating)}
      <span className="text-ink/15">{"★★★★★".slice(rating)}</span>
    </span>
  );
}

export function Cta({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
}) {
  const variants = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    ghost: "border border-ink/15 bg-white text-ink hover:border-brand hover:text-brand-dark",
    light: "bg-white text-ink hover:bg-cream",
  } as const;
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-bold tracking-wide transition ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
