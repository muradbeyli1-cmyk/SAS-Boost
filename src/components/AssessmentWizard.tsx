"use client";

import { useMemo, useState } from "react";
import {
  DOMAIN_META,
  DOMAIN_QUESTIONS,
  MAX_PER_DOMAIN,
  QUESTIONS,
  SCALE,
  type AssessmentResult,
} from "@/lib/assessment";
import { Bar, Card } from "@/components/ui";

const input =
  "w-full rounded-xl border border-ink/10 bg-white px-4 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";
const label = "mb-1.5 block text-xs font-bold tracking-wide text-ink-soft uppercase";

const DIAGNOSES = [
  "Hələ diaqnoz yoxdur",
  "Gec danışıq / dil ləngiliyi",
  "Autizm spektri pozğunluğu",
  "Down sindromu",
  "Serbral iflic (CP)",
  "Diqqət çatışmazlığı",
  "Hissi emal fərqliliyi",
  "Digər",
];

export default function AssessmentWizard() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    childAge: "",
    diagnosis: DIAGNOSES[0],
  });
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const domainIndex = step - 1;
  const currentDomain = DOMAIN_META[domainIndex];
  const questions = useMemo(
    () => (currentDomain ? DOMAIN_QUESTIONS[currentDomain.key] : []),
    [currentDomain],
  );

  const answeredInDomain = questions.filter((q) => answers[q.id] !== undefined).length;
  const answeredTotal = Object.keys(answers).length;
  const canContinue =
    step === 0
      ? profile.name.trim().length > 1 && Number(profile.childAge) > 0
      : answeredInDomain === questions.length;

  async function submit() {
    setStatus("sending");
    setError("");
    try {
      const ordered = QUESTIONS.map((q) => answers[q.id] ?? 0);
      const response = await fetch("/api/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...profile,
          childAge: Number(profile.childAge),
          answers: ordered,
        }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        result?: AssessmentResult;
      };
      if (!response.ok || !data.ok || !data.result) throw new Error(data.error ?? "Xəta");
      setResult(data.result);
      setStep(DOMAIN_META.length + 1);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Xəta baş verdi");
    } finally {
      setStatus("idle");
    }
  }

  if (result) {
    return <ResultView result={result} profile={profile} />;
  }

  return (
    <div className="card-shadow rounded-2xl border border-ink/5 bg-white p-6 sm:p-8">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs font-bold tracking-wide text-ink-soft uppercase">
          <span>
            {step === 0 ? "İştirakçı məlumatı" : `${domainIndex + 1}/5 · ${currentDomain?.label}`}
          </span>
          <span>{Math.round((answeredTotal / QUESTIONS.length) * 100)}% tamamlandı</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-ink/8">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand to-amber-soft transition-all"
            style={{ width: `${Math.round((answeredTotal / QUESTIONS.length) * 100)}%` }}
          />
        </div>
      </div>

      {step === 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={label} htmlFor="a-name">
              Ad, soyad *
            </label>
            <input
              id="a-name"
              className={input}
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            />
          </div>
          <div>
            <label className={label} htmlFor="a-age">
              Uşağın yaşı *
            </label>
            <input
              id="a-age"
              inputMode="numeric"
              className={input}
              value={profile.childAge}
              onChange={(e) => setProfile({ ...profile, childAge: e.target.value })}
            />
          </div>
          <div>
            <label className={label} htmlFor="a-diag">
              Diaqnoz (varsa)
            </label>
            <select
              id="a-diag"
              className={input}
              value={profile.diagnosis}
              onChange={(e) => setProfile({ ...profile, diagnosis: e.target.value })}
            >
              {DIAGNOSES.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="a-phone">
              Telefon (müraciət üçün)
            </label>
            <input
              id="a-phone"
              className={input}
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            />
          </div>
          <div>
            <label className={label} htmlFor="a-email">
              E-poçt
            </label>
            <input
              id="a-email"
              type="email"
              className={input}
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            />
          </div>
        </div>
      ) : (
        <div>
          <h3 className="text-xl font-extrabold text-ink">{currentDomain?.label}</h3>
          <p className="mt-1 mb-6 text-sm text-ink-soft/80">{currentDomain?.hint}</p>
          <div className="space-y-6">
            {questions.map((q, idx) => (
              <div key={q.id} className="rounded-xl border border-ink/8 p-4">
                <p className="mb-3 text-sm font-semibold text-ink">
                  {domainIndex * 3 + idx + 1}. {q.text}
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {SCALE.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: option.value }))}
                      className={`rounded-lg px-2 py-2 text-xs font-bold transition ${
                        answers[q.id] === option.value
                          ? "bg-brand text-white"
                          : "border border-ink/10 bg-white text-ink-soft hover:border-brand"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="rounded-xl border border-ink/15 px-5 py-3 text-sm font-bold disabled:opacity-40"
        >
          ← Geri
        </button>
        {step <= DOMAIN_META.length - 1 ? (
          <button
            type="button"
            disabled={!canContinue}
            onClick={() => setStep((s) => s + 1)}
            className="rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-40"
          >
            Davam et
          </button>
        ) : (
          <button
            type="button"
            disabled={status === "sending"}
            onClick={submit}
            className="rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-60"
          >
            {status === "sending" ? "Hesablanır..." : "Nəticəni göstər"}
          </button>
        )}
      </div>
    </div>
  );
}

function ResultView({
  result,
  profile,
}: {
  result: AssessmentResult;
  profile: { name: string; childAge: string; diagnosis: string; phone: string; email: string };
}) {
  const domainLabels = DOMAIN_META.map((d) => ({
    key: d.key,
    label: d.label,
    value: result.domainPercents[d.key],
    score: result.domainScores[d.key],
  }));

  return (
    <div className="space-y-6">
      <Card className="border-brand/20">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
              Qiymətləndirmə nəticəsi
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-ink">{result.level}</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
              {result.levelDetail}
            </p>
          </div>
          <div className="rounded-2xl bg-ink px-6 py-5 text-center text-white">
            <p className="text-4xl font-extrabold">{result.totalScore}</p>
            <p className="text-xs text-white/60">/ 60 ball</p>
            <p className="mt-2 text-xs font-bold text-amber-soft">{result.percent}% ehtiyac</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-brand-light/60 p-4">
            <p className="text-xs font-bold tracking-wide text-brand-dark uppercase">Tövsiyə olunan</p>
            <p className="mt-1 text-lg font-extrabold text-ink">{result.trackName}</p>
          </div>
          <div className="rounded-xl bg-amber-100/60 p-4">
            <p className="text-xs font-bold tracking-wide text-amber-800 uppercase">Müraciət vaxtı</p>
            <p className="mt-1 text-lg font-extrabold text-ink">{result.urgency}</p>
          </div>
          <div className="rounded-xl bg-ink/5 p-4">
            <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">Ən zəif sahə</p>
            <p className="mt-1 text-lg font-extrabold text-ink">
              {DOMAIN_META.find((d) => d.key === result.weakest)?.label}
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-ink-soft">{result.recommendation}</p>
      </Card>

      <Card>
        <h4 className="mb-5 text-lg font-extrabold text-ink">Sahələr üzrə profil</h4>
        <div className="space-y-4">
          {domainLabels.map((d) => (
            <Bar key={d.key} label={`${d.label} · ${d.score}/${MAX_PER_DOMAIN}`} value={d.value} />
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-ink-soft/70">
          Bu anket skrininq xarakteri daşıyır və klinik diaqnozun əvəzi deyil. Yekun proqram
          mərkəzdə aparılan dinləmə profili (60 dəqiqə) nəticəsində tərtib olunur.
        </p>
      </Card>

      <Card>
        <h4 className="text-lg font-extrabold text-ink">Növbəti addım</h4>
        <p className="mt-2 mb-5 text-sm text-ink-soft">
          {profile.name}, nəticəniz mütəxəssisə göndərildi. Müraciət formasını doldursanız, psixoloqumuz
          bu profili baxaraq 24 saat içində zəng edəcək.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={`/muraciet?track=${encodeURIComponent(result.track)}&score=${result.totalScore}`}
            className="rounded-xl bg-brand px-6 py-3 text-center text-sm font-bold text-white hover:bg-brand-dark"
          >
            Proqrama müraciət et
          </a>
          <a
            href="/proqram"
            className="rounded-xl border border-ink/15 px-6 py-3 text-center text-sm font-bold"
          >
            Proqramın mərhələləri
          </a>
          <a href="tel:+994124996655" className="rounded-xl border border-ink/15 px-6 py-3 text-center text-sm font-bold">
            012 499 66 55
          </a>
        </div>
      </Card>
    </div>
  );
}
