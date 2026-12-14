import type { Metadata } from "next";
import { SITE, TRACKS } from "@/lib/program";
import { Container, SectionTitle, Badge } from "@/components/ui";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Müraciət",
  description: "SAS-Boost Dinləti Proqramına müraciət forması.",
};

export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string; score?: string }>;
}) {
  const params = await searchParams;
  const score = Number(params.score);
  const track = params.track ?? "";

  return (
    <>
      <section className="brand-gradient wave-grid py-14 text-white">
        <Container>
          <Badge tone="amber">Birinci addım</Badge>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Proqrama müraciət
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            Formu doldurun — psixoloqumuz 24 saat içində zəng edəcək. Görüşdən əvvəl anamnez sorğusu
            və dinləmə profili haqqında məlumat veriləcək.
          </p>
          {Number.isFinite(score) && score > 0 ? (
            <div className="mt-6 inline-block rounded-2xl bg-white/12 px-5 py-3 text-sm font-bold backdrop-blur">
              Qiymətləndirmə nəticəniz: {score}/60 ·{" "}
              {TRACKS.find((t) => t.code === track)?.name ?? "Sxem mütəxəssis tərəfindən seçiləcək"}
            </div>
          ) : null}
        </Container>
      </section>

      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <LeadForm
            defaultTrack={track}
            defaultScore={Number.isFinite(score) ? score : undefined}
            source={track ? "qiymətləndirmə" : "müraciət-səhifəsi"}
            title="Müraciət formu"
            subtitle="Məlumatlar yalnız mütəxəssislərimiz tərəfindən istifadə olunur."
          />
          <div>
            <SectionTitle
              eyebrow="Nə baş verir"
              title="Müraciətdən sonra"
              subtitle="Sizi gözləyən addımlar tam şəffafdır."
            />
            <ol className="space-y-4">
              {[
                ["24 saat içində", "Psixoloq zəng edir, 15 dəqiqəlik ilkin söhbət aparılır."],
                ["Görüş (30 dəq)", "Mərkəzdə və ya onlayn: anamnez, sənədlər, gözləntilər."],
                ["Dinləmə profili (60 dəq)", "Uşağın dinləmə, diqqət və dil sahələrinin ölçülməsi."],
                ["Proqram təqdimatı", "Sxem, müddət, qiymət və ailə tapşırıqları izah olunur."],
                ["Başlanğıc", "Portala giriş, plan və ilk seanslar təyin edilir."],
              ].map(([when, what], i) => (
                <li key={when} className="flex gap-4 rounded-2xl border border-ink/5 bg-white p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wide text-brand uppercase">{when}</p>
                    <p className="mt-1 font-semibold text-ink">{what}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-2xl bg-brand-light/40 p-6">
              <p className="font-bold text-ink">Birbaşa əlaqə</p>
              <p className="mt-2 text-sm text-ink-soft">
                📞{" "}
                <a href={SITE.phoneHref} className="font-bold text-brand-dark">
                  {SITE.phone}
                </a>
                <br />
                📱{" "}
                <a href={SITE.mobileHref} className="font-bold text-brand-dark">
                  {SITE.mobile}
                </a>
                <br />
                ✉️{" "}
                <a href={`mailto:${SITE.email}`} className="font-bold text-brand-dark">
                  {SITE.email}
                </a>
              </p>
              <p className="mt-3 text-sm text-ink-soft">📍 {SITE.address}</p>
              <p className="mt-1 text-sm text-ink-soft">🕘 {SITE.hours}</p>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
