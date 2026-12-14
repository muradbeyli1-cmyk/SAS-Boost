import Image from "next/image";
import type { Metadata } from "next";
import { EQUIPMENT, FAQS, PHASES, SITE, STEPS, TRACKS } from "@/lib/program";
import { Badge, Card, Container, Cta, SectionTitle } from "@/components/ui";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Proqram haqqında",
  description:
    "SAS-Boost Dinləti Proqramının mərhələləri, avadanlığı, elmi əsası və tətbiq qaydaları.",
};

export default function ProgramPage() {
  return (
    <>
      <section className="brand-gradient wave-grid py-16 text-white">
        <Container>
          <Badge tone="amber">Proqram bələdçisi</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            SAS-Boost Dinləti Proqramı
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            Nöroplastisitə sahəsində aparılan tədqiqatlara əsaslanaraq inkişaf etdirdiyimiz beyin
            təlimi proqramıdır. Proqram hər uşağa xüsusi hazırlanmış səslərin qulaqlıq vasitəsilə
            dinətdirilməsi yolu ilə iki yarıkürənin daha sürətli və balanslı işləməsini təmin etməyə
            və bununla da beyin funksionallığının artmasına kömək etməyi hədəfləyir.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Cta href="/muraciet" variant="light">
              Müraciət et
            </Cta>
            <Cta
              href="/qiymetlendirme"
              className="border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20"
            >
              Pulsuz qiymətləndirmə
            </Cta>
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow="Əsas prinsip"
              title="“Eşitmə” deyil — “dinləmə”"
              subtitle="Eşitmə passiv, dinləmə isə aktiv prosesdir. Proqramın məqsədi beynin səsə diqqət yetirmə bacarığını, yəni dinləmə əzələsini və emal yollarını yenidən təlim etməkdir."
            />
            <p className="text-sm leading-relaxed text-ink-soft/85">
              Uşaq qulaqlığı taxarkən sadəcə musiqi dinləmir. Cihaz daxilində səsə bir neçə
              transformasiya tətbiq olunur: tezlik suduru, dinamik keçid, sol–sağ balans və sümük
              keçiriciliyi. Bu transformasiyaların kombinasiyası hər uşaq üçün fərdi qurulur —
              eyni material fərqli parametrlərlə tamamilə fərqli təsir verir.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft/85">
              Seanslar oyun, hərəkət və nitq məşqləri ilə birləşdirilir. Ailə hər həftə portalda
              müşahidələrini qeyd edir, mütəxəssis isə proqramı real nəticələrə görə tənzimləyir.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl card-shadow">
            <Image
              src="/images/session.jpg"
              alt="Dinləmə avadanlığı"
              width={900}
              height={700}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>

      <section className="bg-white py-16">
        <Container>
          <SectionTitle
            eyebrow="Mərhələlər"
            title="45 günlük tam sxem"
            subtitle="Standart sxem ilk iki mərhələdən (30 gün) ibarətdir. Ağır vəziyyətlərdə üçüncü — vokal mərhələ də əlavə olunur."
          />
          <div className="space-y-5">
            {PHASES.map((p) => (
              <Card key={p.no} className="grid gap-6 lg:grid-cols-[auto_1fr_1fr]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-lg font-extrabold text-white">
                  {p.no}
                </div>
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                    {p.days} · {p.sessions}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold text-ink">{p.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft/70">{p.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft/90">{p.goal}</p>
                  <ul className="mt-3 space-y-1 text-sm text-ink-soft/80">
                    {p.focus.map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-cream p-5">
                  <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">
                    Audio material
                  </p>
                  <p className="mt-2 text-sm font-semibold text-ink">{p.material}</p>
                  <p className="mt-4 text-xs font-bold tracking-wide text-ink-soft uppercase">
                    Rejim
                  </p>
                  <p className="mt-2 text-sm text-ink-soft/85">{p.frequency}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionTitle
            eyebrow="Avadanlıq və texnologiya"
            title="Səs necə dəyişdirilir?"
            subtitle="Proqramın gücü musiqidə deyil, səsə tətbiq olunan mühəndislik dəyişikliklərindədir."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EQUIPMENT.map((e) => (
              <Card key={e.title}>
                <p className="font-bold text-ink">{e.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft/85">{e.text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <SectionTitle eyebrow="Schemlər" title="Hansı sxem kimə uyğundur?" align="center" />
          <div className="grid gap-5 lg:grid-cols-3">
            {TRACKS.map((t, i) => (
              <div
                key={t.code}
                className={`card-shadow rounded-2xl border p-6 ${
                  i === 1 ? "border-brand bg-brand-light/30" : "border-ink/5 bg-white"
                }`}
              >
                <p className="text-lg font-extrabold text-ink">{t.name}</p>
                <div className="mt-4 flex gap-6 text-sm">
                  <div>
                    <p className="text-2xl font-extrabold text-brand">{t.days}</p>
                    <p className="text-xs text-ink-soft/70">dinləmə günü</p>
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold text-brand">{t.hours}</p>
                    <p className="text-xs text-ink-soft/70">saat stimul</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft/85">{t.for}</p>
                {i === 1 ? (
                  <p className="mt-4 inline-block rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                    Ən çox seçilən
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionTitle eyebrow="Axın" title="Proses addım-addım" />
            <ol className="space-y-4">
              {STEPS.map((s) => (
                <li key={s.no} className="flex gap-4 rounded-2xl border border-ink/5 bg-white p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-sm font-bold text-white">
                    {s.no}
                  </span>
                  <div>
                    <p className="font-bold text-ink">{s.title}</p>
                    <p className="mt-1 text-sm text-ink-soft/85">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <SectionTitle eyebrow="Təhlükəsizlik" title="Nəyi bilmək lazımdır" />
            <div className="space-y-3 text-sm leading-relaxed text-ink-soft/90">
              {[
                "Səs həmişə eşitmə həddinin aşağısında, tibbi normalara uyğun tətbiq olunur.",
                "Orta qulaq iltihabı və ya eşitmə itkisi şübhəsində əvvəlcə həkim (ENT) rəyi alınır.",
                "Proqram epilepsiya, kəskin psixi vəziyyət və ya qulaqda kəskin ağrı olan hallarda təxirə salınır.",
                "Bütün seanslarda iştirakçı yalnız kənardan müşahidə edir — heç bir invaziv müdaxilə yoxdur.",
                "Valideyn istənilən vaxt proqramı dayandıra bilər; imtina heç bir öhdəlik yaratmır.",
              ].map((text) => (
                <div key={text} className="rounded-xl border border-ink/5 bg-white p-4">
                  {text}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-ink-soft">
              <strong className="text-ink">İmtina:</strong> SAS-Boost tibbi məsləhət vermir. Bütün
              məzmun ümumi məlumat xarakteri daşıyır və peşəkar tibbi məsləhət, diaqnoz və ya
              müalicənin əvəzini tutmur.
            </div>
            <p className="mt-6 text-sm font-semibold text-ink-soft">
              Suallarınız üçün:{" "}
              <a href={SITE.phoneHref} className="text-brand-dark">
                {SITE.phone}
              </a>
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ink py-16 text-white">
        <Container>
          <SectionTitle light eyebrow="Suallar" title="Tez-tez verilən suallar" />
          <div className="grid gap-4 md:grid-cols-2">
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

      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionTitle
              eyebrow="Qeydiyyat"
              title="Proqrama başlamaq üçün müraciət edin"
              subtitle="Formu doldurun — psixoloqumuz 24 saat içində əlaqə saxlayır və birinci söhbəti planlaşdırır."
            />
            <div className="rounded-2xl bg-brand-light/40 p-6 text-sm leading-relaxed text-ink-soft">
              <p className="font-bold text-ink">Nələr lazımdır?</p>
              <ul className="mt-2 space-y-1.5">
                <li>• Varlısa diaqnoz sənədi və ya mütəxəssis rəyi</li>
                <li>• Uşağın adı, yaşı və əsas şikayətlər</li>
                <li>• hazırda gedilən terapiyalar (varsa)</li>
                <li>• Gündəlik qrafik üzrə əlverişli saatlar</li>
              </ul>
            </div>
          </div>
          <LeadForm compact source="proqram-səhifəsi" />
        </div>
      </Container>
    </>
  );
}
