import type { Metadata } from "next";
import { Container, SectionTitle, Badge } from "@/components/ui";
import AssessmentWizard from "@/components/AssessmentWizard";
import { DOMAIN_META, MAX_TOTAL } from "@/lib/assessment";

export const metadata: Metadata = {
  title: "Pulsuz online qiymətləndirmə",
  description:
    "15 suallıq anket 5 funksional sahə üzrə ehtiyac profilini çıxarır və hansı SAS-Boost sxeminin uyğun olduğunu göstərir.",
};

export default function AssessmentPage() {
  return (
    <>
      <section className="brand-gradient wave-grid py-14 text-white">
        <Container>
          <Badge tone="amber">Pulsuz · 3 dəqiqə · Dərhal nəticə</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Uşağınızın funksional profili
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            Anket 5 sahədə 15 sualdan ibarətdir. Nəticədə ehtiyac səviyyəsi, ən zəif sahə və tövsiyə
            olunan proqram sxemi göstərilir. Nəticə mütəxəssisə göndərilir və müraciət etdikdə ilk
            söhbətdə əsas kimi istifadə olunur.
          </p>
        </Container>
      </section>

      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionTitle
              eyebrow="Nə ölçülür"
              title="Beş funksional sahə"
              subtitle="Hər sahədə 3 sual, hər sual 0–4 bal. Maksimum 60 bal."
            />
            <div className="space-y-3">
              {DOMAIN_META.map((d, i) => (
                <div key={d.key} className="rounded-2xl border border-ink/5 bg-white p-5 card-shadow">
                  <p className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                    Sahə {i + 1}
                  </p>
                  <p className="mt-1 font-bold text-ink">{d.label}</p>
                  <p className="mt-1 text-sm text-ink-soft/80">{d.hint}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-ink-soft">
              Bu anket skrininq vasitəsidir, klinik diaqnoz qoymur. Yekun proqram mərkəzdə aparılan
              dinləmə profili (60 dəqiqə) və mütəxəssis söhbəti əsasında tərtib olunur. Maksimal bal:{" "}
              {MAX_TOTAL}.
            </div>
          </div>
          <AssessmentWizard />
        </div>
      </Container>
    </>
  );
}
