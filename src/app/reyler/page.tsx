import type { Metadata } from "next";
import { getPublicStats } from "@/lib/data";
import { Container, SectionTitle, Stars, Badge, Card } from "@/components/ui";
import FeedbackForm from "@/components/FeedbackForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ailə rəyləri",
  description: "SAS-Boost Dinləti Proqramını bitirmiş ailələrin rəyləri və təcrübələri.",
};

export default async function ReviewsPage() {
  const { approved, total, average, distribution } = await getPublicStats();

  return (
    <>
      <section className="brand-gradient wave-grid py-14 text-white">
        <Container>
          <Badge tone="amber">Ailə təcrübələri</Badge>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Valideynlər nə deyir
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            Rəylər yalnız proqramı bitirmiş ailələrdən toplanır və dərc olunmazdan əvvəl
            yoxlanılır. Ad və şəhər valideynin razılığı ilə göstərilir.
          </p>
        </Container>
      </section>

      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="card-shadow rounded-2xl border border-ink/5 bg-white p-6">
              <p className="text-xs font-bold tracking-[0.2em] text-brand uppercase">Ümumi</p>
              <div className="mt-3 flex items-end gap-3">
                <p className="text-5xl font-extrabold text-ink">{average.toFixed(1)}</p>
                <div className="pb-2">
                  <Stars rating={Math.round(average)} className="text-xl" />
                  <p className="text-xs text-ink-soft/70">{total} dərc olunmuş rəy</p>
                </div>
              </div>
              <div className="mt-6 space-y-2">
                {(["5", "4", "3", "2", "1"] as const).map((star) => {
                  const value = distribution[star] ?? 0;
                  const pct = total ? Math.round((value / total) * 100) : 0;
                  return (
                    <div key={star} className="flex items-center gap-3 text-xs">
                      <span className="w-4 font-bold text-ink-soft">{star}</span>
                      <span className="text-amber-500">★</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink/8">
                        <div className="h-full rounded-full bg-amber-soft" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="w-6 text-right font-semibold text-ink-soft">{value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-ink-soft">
              Nəticələr insanlarda fərqlidir və proqramın effektivliyi mütləq zəmanət verilmir. Bəzi
              uşaqlarda bir dövr, bəzilərində bir neçə dövr lazım olur.
            </div>
          </div>

          <div id="yaz">
            <FeedbackForm />
          </div>
        </div>
      </Container>

      <section className="bg-white py-12">
        <Container>
          <SectionTitle eyebrow="Rəylər" title="Bütün rəylər" />
          <div className="grid gap-5 md:grid-cols-2">
            {approved.map((f) => (
              <Card key={f.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-ink">{f.name}</p>
                    <p className="text-xs text-ink-soft/70">
                      {f.city ?? "—"} · {f.childAge ? `${f.childAge} yaş` : "—"} · {f.program}
                    </p>
                  </div>
                  <Stars rating={f.rating} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft/90">“{f.body}”</p>
                <p className="mt-3 text-xs text-ink-soft/50">
                  {new Date(f.createdAt).toLocaleDateString("az-AZ", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
