import Image from "next/image";
import Link from "next/link";
import { BENEFITS, CONDITIONS, FAQS, OUTCOMES, PHASES, SITE, STEPS, TRACKS } from "@/lib/program";
import { getPublicStats } from "@/lib/data";
import { Badge, Card, Container, Cta, SectionTitle, Stat, Stars } from "@/components/ui";
import LeadForm from "@/components/LeadForm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const stats = await getPublicStats();

  return (
    <>
      <section className="brand-gradient wave-grid relative overflow-hidden">
        <Container className="grid items-center gap-10 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <Badge tone="amber">3 yaşdan yuxarı uşaqlar və böyüklər üçün</Badge>
            <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl">
              Beyni səslə oyadan <span className="text-amber-soft">dinləti proqramı</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
              SAS-Boost Dinləti Proqramı — nöroplastisitə araşdırmalarına əsaslanaraq hazırlanmış
              beyin stimullaşdırma proqramıdır. Hər uşağa fərdi seçilmiş səslər qulaqlıq vasitəsilə
              dinətdirilir, iki yarıkürənin daha sürətli və balanslı işləməsinə, bununla da beyin
              funksionallığının artmasına kömək edilir.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Cta href="/muraciet" variant="light" className="sm:px-8">
                Pulsuz müraciət et
              </Cta>
              <Cta
                href="/qiymetlendirme"
                className="border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20"
              >
                3 dəqiqəlik qiymətləndirmə
              </Cta>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                ["1842", "tamamlanmış dövr"],
                ["94%", "ailə məmnunluğu"],
                ["45 saat", "maksimal sxem"],
                ["12 il", "təcrübə"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-xl bg-white/10 p-3 backdrop-blur">
                  <dt className="text-lg font-extrabold text-white">{value}</dt>
                  <dd className="text-[11px] leading-tight text-white/60">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900"
                alt="Qulaqlıqla dinləmə seansında olan uşaq"
                width={900}
                height={1100}
                priority
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-white p-4 shadow-xl sm:block">
              <p className="text-xs font-bold tracking-wide text-brand uppercase">Gündəlik rejim</p>
              <p className="mt-1 text-sm font-bold text-ink">2 seans × 30 dəqiqə</p>
              <p className="text-xs text-ink-soft/70">mütəxəssis nəzarətində</p>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Dinləmə profili", "Uşağın eşitmə və diqqət profili 60 dəqiqədə ölçülür."],
            ["02", "Fərdi material", "Səs filtr parametrləri yalnız sizin uşağınıza uyğun qurulur."],
            ["03", "Mərhələli dövr", "15 günlük dinləmə blokları, inteqrasiya fasilələri ilə."],
          ].map(([no, title, text]) => (
            <Card key={no} className="flex gap-4">
              <span className="text-2xl font-extrabold text-brand/25">{no}</span>
              <div>
                <p className="font-bold text-ink">{title}</p>
                <p className="mt-1 text-sm text-ink-soft/85">{text}</p>
              </div>
            </Card>
          ))}
        </div>
      </Container>

      <section className="bg-white py-16">
        <Container>
          <SectionTitle
            eyebrow="Proqramın fayda göstərdiyi sahələr"
            title="Nə üçün ailələr SAS-Boost seçir"
            subtitle="Proqram ayrı-ayrı simptomlara deyil, beyinin məlumatı emal etmə üsuluna təsir edir — bu səbəbdən təsir bir neçə sahəyə eyni vaxtda yayılır."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => (
              <Card key={b.title} className="transition hover:-translate-y-0.5">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-xl">
                  {b.icon}
                </div>
                <p className="font-bold text-ink">{b.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft/85">{b.text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Kimlər üçün"
            title="Proqram hansı vəziyyətlərdə tətbiq olunur"
            subtitle="SAS-Boost Dinləti Proqramı dil və danışıq pozğunluqları, autizm spektri, Down sindromu və serbral iflic kimi vəziyyətlərdə 3 yaşdan yuxarı uşaqlar və böyüklər üçün tətbiq olunur."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONDITIONS.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-ink/5 bg-white p-5 card-shadow"
              >
                <p className="font-bold text-ink">{c.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/85">{c.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <p className="text-sm leading-relaxed text-ink-soft">
              <strong className="text-ink">Vacibdir:</strong> proqram tibbi diaqnozun və müalicənin
              əvəzi deyil. Zehin, danışıq və hərəki inkişafı dəstəkləyən təhsil-reabilitasiya
              proqramıdır və həkim-təyin olunmuş müalicə ilə paralel aparılır.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-16 text-white">
        <Container>
          <SectionTitle
            light
            eyebrow="Üç mərhələli sxem"
            title="Proqramın anatomiyası"
            subtitle="Hər mərhələ beynin müəyyən bir şəbəkəsini hədəfləyir və növbəti mərhələnin zəminini yaradır. Mərhələlər arası fasilələr qazancların beyində sabitləşməsi üçün vacibdir."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {PHASES.map((p) => (
              <div key={p.no} className="rounded-2xl bg-white/8 p-6 backdrop-blur">
                <p className="text-xs font-bold tracking-[0.2em] text-amber-soft uppercase">
                  Mərhələ {p.no}
                </p>
                <h3 className="mt-2 text-lg font-extrabold text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-white/65">{p.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                  <span className="rounded-full bg-white/12 px-3 py-1">{p.days}</span>
                  <span className="rounded-full bg-white/12 px-3 py-1">{p.sessions}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/70">{p.goal}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-white/60">
                  {p.focus.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {TRACKS.map((t) => (
              <div key={t.code} className="rounded-xl border border-white/15 px-4 py-3">
                <p className="text-sm font-extrabold text-white">{t.name}</p>
                <p className="text-xs text-white/55">
                  {t.days} gün · {t.hours} saat · {t.for}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl card-shadow">
            <Image
              src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900"
              alt="Dinləmə seansı avadanlığı"
              width={900}
              height={700}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <SectionTitle
              eyebrow="Elmi əsas"
              title="Dinləmə necə işləyir?"
              subtitle="Qulaq yalnız “eşitmə” orqanı deyil — bədənin tarazlıq və oyadılma sistemidir. Dinləmə yolu ilə verilən strukturlaşdırılmış stimul beyində yeni sinir əlaqələrinin formalaşmasına şərait yaradır."
            />
            <ul className="space-y-4">
              {[
                [
                  "Nöroplastisitə",
                  "Beyin təkrarlanan stimulla təkrar formalaşır. Strukturlaşdırılmış dinləmə bu formalaşmanı hədəfli istiqamətə yönəldir.",
                ],
                [
                  "Vestibulyar əlaqə",
                  "Qulaq daxilindəki tarazlıq orqanı motorika, bədən sxemi və diqqətlə birbaşa bağlıdır.",
                ],
                [
                  "Səs filtri",
                  "Dinamik filtr səsi gözlənilməz keçidlərlə dəyişir — beyin passiv dinləmədən çıxıb aktiv emala keçir.",
                ],
                [
                  "Valideyn səsi",
                  "Yüksək tezliyə süzülmüş ana səsi uşaq üçün ən güclü emosional və dil stimuludur.",
                ],
              ].map(([title, text]) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <div>
                    <p className="font-bold text-ink">{title}</p>
                    <p className="text-sm text-ink-soft/85">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Cta href="/proqram" className="mt-8">
              Proqram haqqında ətraflı
            </Cta>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <SectionTitle
            eyebrow="Necə gedir"
            title="Müraciətdən yekun hesabata 6 addım"
            align="center"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s) => (
              <Card key={s.no} className="relative">
                <span className="absolute top-5 right-5 text-3xl font-extrabold text-ink/8">
                  {s.no}
                </span>
                <p className="font-bold text-ink">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/85">{s.text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <SectionTitle
                eyebrow="Pulsuz xidmət"
                title="3 dəqiqəlik online qiymətləndirmə"
                subtitle="15 suallıq anket 5 funksional sahə üzrə ehtiyac profilini çıxarır və hansı sxemin daha uyğun olduğunu göstərir. Nəticə dərhal ekranda görünür."
              />
              <div className="space-y-3">
                {[
                  "Diqqət və icra funksiyaları",
                  "Dinləmə və dil",
                  "Motorika və tarazlıq",
                  "Emosiya və sosial ünsiyyət",
                  "Hissi emal",
                ].map((d) => (
                  <div
                    key={d}
                    className="flex items-center gap-3 rounded-xl border border-ink/5 bg-white px-4 py-3"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-light text-xs font-bold text-brand-dark">
                      ✓
                    </span>
                    <span className="text-sm font-semibold text-ink-soft">{d}</span>
                  </div>
                ))}
              </div>
              <Cta href="/qiymetlendirme" className="mt-7">
                Qiymətləndirməyə başla
              </Cta>
              <p className="mt-4 text-sm text-ink-soft/70">
                Zəng etmək istəyirsiniz?{" "}
                <a href={SITE.phoneHref} className="font-bold text-brand-dark">
                  {SITE.phone}
                </a>
              </p>
            </div>
            <LeadForm />
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <SectionTitle
            eyebrow="Nəticə göstəriciləri"
            title="1842 tamamlanmış dövrün statistikası"
            align="center"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OUTCOMES.map((o) => (
              <Stat key={o.label} value={`${o.value}${o.suffix}`} label={o.label} note={o.note} />
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Cta href="/neticeler" variant="ghost">
              Nəticələr səhifəsinə keç
            </Cta>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Ailə rəyləri"
            title="Onlar artıq bu yolu keçiblər"
            subtitle={`Saytda dərc olunan ${stats.total} rəyin orta qiyməti ${stats.average.toFixed(1)}/5-dır.`}
          />
          <div className="grid gap-5 md:grid-cols-2">
            {stats.approved.slice(0, 4).map((f) => (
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
              </Card>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Cta href="/reyler" variant="ghost">
              Bütün rəylər
            </Cta>
            <Cta href="/reyler#yaz" variant="ghost">
              Rəyini yaz
            </Cta>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-16 text-white">
        <Container>
          <SectionTitle light eyebrow="Suallar" title="Ən çox verilən suallar" />
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-white/12 bg-white/5 p-5 open:bg-white/10"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-white">
                  {f.q}
                  <span className="text-amber-soft transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl card-shadow">
            <Image
              src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900"
              alt="Valideyn və uşaq məşq edir"
              width={900}
              height={700}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <Badge>Bütün proqramlar mütəxəssis nəzarətində</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink">
              Gəlin birlikdə uğuru əngəlləyən problemlərin öhdəsindən gələk
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft/85">
              Qısa vaxtda həyatınızda fərq yaradaq. Psixoloq və uşaq inkişafı müəllimlərimiz hər
              addımda sizinlədir.
            </p>
            <div className="mt-6 space-y-2 text-sm font-semibold text-ink-soft">
              <p>
                📞{" "}
                <Link href={SITE.phoneHref} className="text-brand-dark">
                  {SITE.phone}
                </Link>
              </p>
              <p>🕘 {SITE.hours}</p>
              <p>📍 {SITE.address}</p>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Cta href="/muraciet">Müraciət forması</Cta>
              <Cta href="/portal" variant="ghost">
                Valideyn portalı
              </Cta>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}






