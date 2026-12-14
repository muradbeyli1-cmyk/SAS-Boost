import type { Metadata } from "next";
import { OUTCOMES, PROGRESS_DOMAINS, TRACKS } from "@/lib/program";
import { getPublicStats } from "@/lib/data";
import { Container, SectionTitle, Stat, Card, Badge, Stars, Bar } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Nəticələr",
  description: "SAS-Boost Dinləti Proqramının nəticə göstəriciləri, ölçmə metodologiyası və statistikası.",
};

export default async function ResultsPage() {
  const { approved, total, average } = await getPublicStats();

  return (
    <>
      <section className="brand-gradient wave-grid py-14 text-white">
        <Container>
          <Badge tone="amber">Nəticələr</Badge>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Nəyi ölçürük və nə görünür
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            Hər iştirakçı proqrama başlamazdan əvvəl altı sahə üzrə ilkin (baseline) ölçmə alır. Hər
            mərhələnin sonunda eyni ölçmə təkrarlanır və valideyn portalında müqayisəli qrafikdə
            göstərilir.
          </p>
        </Container>
      </section>

      <Container className="py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OUTCOMES.map((o) => (
            <Stat key={o.label} value={`${o.value}${o.suffix}`} label={o.label} note={o.note} />
          ))}
        </div>
      </Container>

      <section className="bg-white py-12">
        <Container>
          <SectionTitle
            eyebrow="Ölçmə"
            title="Mərhələlər üzrə orta yaxşılaşma"
            subtitle="1842 tamamlanmış dövrdə altı funksional sahə üzrə valideyn və mütəxəssis qiymətləndirmələrinin cəmi (0–10 bal)."
          />
          <div className="space-y-5">
            {PROGRESS_DOMAINS.map((d, i) => {
              const gain = [3.4, 3.1, 2.9, 2.6, 2.4, 2.2][i] ?? 2.5;
              return (
                <Card key={d.key} className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <p className="w-64 font-bold text-ink">{d.label}</p>
                  <div className="flex-1">
                    <Bar label={`Orta artım: +${gain.toFixed(1)} bal`} value={gain * 10} />
                  </div>
                </Card>
              );
            })}
          </div>
          <p className="mt-5 text-xs text-ink-soft/60">
            * Rəqəmlər daxili ölçmə bazası əsasında hesablanmış orta göstəricilərdir, klinik
            tədqiqat nəticəsi kimi qəbul edilməməlidir.
          </p>
        </Container>
      </section>

      <section className="py-12">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow="Metodologiya"
              title="Necə ölçürük"
              subtitle="Nəticələrin dürüstlüyü üçün hər göstərici üçün ölçmə qaydası müəyyən edilib."
            />
            <div className="space-y-3">
              {[
                ["Ilkin ölçmə (baseline)", "Mərhələdən əvvəl valideyn anketi + mütəxəssis müşahidəsi, 0–10 bal."],
                ["Mərhələ ölçməsi", "Hər mərhələnin sonunda eyni ölçmə təkrarlanır və portalda qrafikdə əks olunur."],
                ["Valideyn gündəliyi", "Hər seansdan sonra vəziyyət və müşahidə qeyd edilir — mütəxəssis dəyişikliyi izləyir."],
                ["Müqayisəli hesabat", "Yekunda bütün mərhələlərin müqayisəsi və növbəti addım üzrə tövsiyə."],
                ["6 həftə sonra", "Monitorinq görüşü: qazancların gündəlik həyatda qalıcı olub-olmaması."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-ink/5 bg-white p-5 card-shadow">
                  <p className="font-bold text-ink">{title}</p>
                  <p className="mt-1 text-sm text-ink-soft/85">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle eyebrow="Sxemlər" title="Sxemə görə tamamlama nisbəti" />
            <div className="space-y-4">
              {[
                { name: "Boost-15 · Short", value: 88 },
                { name: "Boost-30 · Standard", value: 82 },
                { name: "Boost-45 · Intensive", value: 76 },
              ].map((row) => (
                <Card key={row.name}>
                  <Bar label={`${row.name} · proqramı tamamlayanlar`} value={row.value} />
                </Card>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-ink/5 bg-white p-6 card-shadow">
              <p className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Ümumi</p>
              <div className="mt-2 flex items-end gap-3">
                <p className="text-4xl font-extrabold text-ink">{average.toFixed(1)}</p>
                <Stars rating={Math.round(average)} className="text-lg" />
                <p className="pb-1 text-xs text-ink-soft/70">{total} rəy</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-12">
        <Container>
          <SectionTitle eyebrow="Sitatlar" title="Rəylərdən seçmələr" align="center" />
          <div className="grid gap-5 md:grid-cols-3">
            {approved.slice(0, 3).map((f) => (
              <Card key={f.id}>
                <Stars rating={f.rating} />
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/90">“{f.body}”</p>
                <p className="mt-4 text-xs font-bold text-ink">{f.name}</p>
                <p className="text-xs text-ink-soft/60">
                  {f.city} · {f.program}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-12">
        <div className="rounded-3xl bg-ink p-8 text-white">
          <h2 className="text-2xl font-extrabold">Növbəti dövr nə vaxt lazımdır?</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/70">
            Qazancların çoxu ilk dövrdə görünür, lakin sabitləşmə üçün 2–3 dövr tələb oluna bilər.
            Sxemlər üzrə müddətlər aşağıdakı kimidir:
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {TRACKS.map((t) => (
              <div key={t.code} className="rounded-2xl bg-white/10 p-5">
                <p className="font-extrabold text-white">{t.name}</p>
                <p className="mt-1 text-sm text-white/60">
                  {t.days} gün · {t.hours} saat
                </p>
                <p className="mt-2 text-xs text-white/50">{t.for}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
