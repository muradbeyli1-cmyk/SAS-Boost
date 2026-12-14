import type { Metadata } from "next";
import { SITE } from "@/lib/program";
import { Container, SectionTitle, Badge } from "@/components/ui";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Əlaqə",
  description: "SAS-Boost Dinləti Proqramı ilə əlaqə: telefon, e-poçt, ünvan və iş saatları.",
};

export default function ContactPage() {
  return (
    <>
      <section className="brand-gradient wave-grid py-14 text-white">
        <Container>
          <Badge tone="amber">Əlaqə</Badge>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Gəlin danışaq
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            Suallarınızı cavablamaq üçün formu doldura, birbaşa zəng edə və ya mərkəzimizə gələ
            bilərsiniz. Bütün təlim proqramlarımız psixoloq və uşaq inkişafı müəllimlərimizin
            müşayiəti ilə keçir.
          </p>
        </Container>
      </section>

      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionTitle eyebrow="Ünvan və telefon" title="Əlaqə məlumatları" />
            <div className="space-y-4">
              {[
                ["📞", "Telefon", SITE.phone, SITE.phoneHref],
                ["📱", "Mobil", SITE.mobile, SITE.mobileHref],
                ["✉️", "E-poçt", SITE.email, `mailto:${SITE.email}`],
              ].map(([icon, label, value, href]) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 rounded-2xl border border-ink/5 bg-white p-5 card-shadow transition hover:border-brand"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-lg">
                    {icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">{label}</p>
                    <p className="font-bold text-ink">{value}</p>
                  </div>
                </a>
              ))}
              <div className="rounded-2xl border border-ink/5 bg-white p-5 card-shadow">
                <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">Ünvan</p>
                <p className="mt-1 font-bold text-ink">{SITE.address}</p>
                <p className="mt-1 text-sm text-ink-soft/80">{SITE.hours}</p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-3xl border border-ink/5 card-shadow">
              <div className="brand-gradient wave-grid flex h-56 items-center justify-center p-6 text-center text-white">
                <div>
                  <p className="text-4xl">📍</p>
                  <p className="mt-2 font-bold">{SITE.address}</p>
                  <p className="mt-1 text-sm text-white/60">
                    Nərimanov metro yaxınlığı · Pulsuz parkovka
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-ink-soft">
              <strong className="text-ink">Qeyd:</strong> Görüş yalnız əvvəlcədən razılaşdırmaqla
              aparılır. Zəng edərkən uşağın yaşını və əsas şikayəti qeyd edin — bu, görüşü daha
              effektiv edir.
            </div>
          </div>

          <LeadForm
            source="elaqe-səhifəsi"
            title="Sualınızı göndərin"
            subtitle="Formu doldurun, psixoloqumuz 24 saat içində cavab verir."
          />
        </div>
      </Container>
    </>
  );
}
