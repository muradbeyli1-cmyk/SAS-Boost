"use client";

import { useEffect, useRef, useState } from "react";
import { PROGRESS_DOMAINS } from "@/lib/program";
import { Bar, Card } from "@/components/ui";

export type SessionDTO = {
  id: number;
  phase: number;
  day: number;
  slot: number;
  minutes: number;
  material: string;
  status: string;
  mood: string | null;
  notes: string | null;
  date: string;
  completed: boolean;
};

export type ProgressDTO = {
  phase: number;
  scores: Record<string, number>;
  note: string | null;
  date: string;
};

const MOODS = ["sakit", "aktiv", "yorgun", "əsəbi", "yeni söz dedi", "göz təması"];

const PHASE_TIPS: Record<number, { title: string; items: string[] }> = {
  1: {
    title: "Hazırlıq mərhələsi — evdə nə edirik?",
    items: [
      "Seans zamanı sakit, az işıqlı otaq; eyni vaxtda planşet və TV istifadə edilmir.",
      "Gündəlik 20 dəq azın motor oyunu: pilləkən, tullanma, balans taxtası, ağır yastıq.",
      "Yatmazdan əvvəl 5 dəq “qulaq masajı” və ritmik yellənmə.",
      "Hər seansdan sonra portalda vəziyyəti qeyd edin — mütəxəssis hər səhər baxır.",
    ],
  },
  2: {
    title: "Aktivləşdirmə mərhələsi — evdə nə edirik?",
    items: [
      "Seansdan dərhal sonra 10 dəq “kar üzü” oyunu və şifahi tapşırıqlar (bir, iki, üç addım).",
      "Hər gün 5 yeni sözü jest və obyektlə göstərin, portalın qeyd hissəsinə yazın.",
      "Valideyn səsi materialını gündə ən azı 1 dəfə birlikdə dinləyin.",
      "Növbəlik oyunları (növbə ilə kub atmaq) sosial ünsiyyəti gücləndirir.",
    ],
  },
  3: {
    title: "Sabitləşdirmə mərhələsi — evdə nə edirik?",
    items: [
      "Mikrofon məşqlərindən sonra gündə 10 dəq oxu və təkrar məşqi.",
      "Artikulyasiya gimnastikası: dil, dodaq, zərf hərəkətləri güzgü qarşısında.",
      "Qazancları məktəb/bağça mühitinə köçürün — müəllimlə qısa hesabat paylaşın.",
      "Proqramın bitməsindən 6 həftə sonra monitorinq görüşü planlaşdırın.",
    ],
  },
};

export default function PortalDashboard({
  client,
  sessions,
  progress,
  weekly,
  domainProgress,
}: {
  client: {
    id: number;
    code: string;
    name: string;
    childName: string;
    childAge: number;
    track: string;
    startDate: string;
    currentPhase: number;
    status: string;
    specialist: string | null;
    diagnosis: string | null;
  };
  sessions: SessionDTO[];
  progress: ProgressDTO[];
  weekly: { label: string; done: number; total: number }[];
  domainProgress: { key: string; label: string; baseline: number; current: number }[];
}) {
  const [list, setList] = useState<SessionDTO[]>(sessions);
  const [selected, setSelected] = useState<SessionDTO | null>(
    sessions.find((s) => !s.completed) ?? null,
  );
  const [mood, setMood] = useState(MOODS[0]);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const completed = list.filter((s) => s.completed);
  const planned = list.length;
  const totalMinutes = completed.length * 30;
  const currentDay = completed.length > 0 ? Math.min(completed.length + 1, planned) : 1;
  const nextSession = list.find((s) => !s.completed);
  const phase = selected?.phase ?? client.currentPhase;
  const daysInPhase = list.filter((s) => s.phase === (selected?.phase ?? 1)).map((s) => s.day);
  const phaseCompleted = list.filter((s) => s.completed && s.phase === phase).length;

  const [seconds, setSeconds] = useState(30 * 60);
  const [running, setRunning] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setRunning(false);
          beep();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  function beep() {
    try {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      audioRef.current = audioRef.current ?? new Ctor();
      const ctx = audioRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.value = 0.15;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch {
      /* səs icazəsi yoxdur */
    }
  }

  async function checkIn() {
    if (!selected) return;
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/portal/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: selected.id, mood, notes }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Xəta");
      setList((prev) =>
        prev.map((s) =>
          s.id === selected.id ? { ...s, completed: true, status: "tamamlanıb", mood, notes } : s,
        ),
      );
      setSelected((prev) => {
        if (!prev) return null;
        const next = list.find((s) => s.id !== prev.id && !s.completed);
        return next ?? null;
      });
      setNotes("");
      setSeconds(30 * 60);
      setMessage("Seans qeydə alındı. Afiyyət diləyirik! 🎧");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Xəta baş verdi");
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/portal";
  }

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const pct = planned ? Math.round((completed.length / planned) * 100) : 0;

  return (
    <div className="space-y-8">
      <div className="brand-gradient wave-grid rounded-3xl p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-amber-soft uppercase">
              {client.code} · {client.track}
            </p>
            <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Salam, {client.name.split(" ")[0]}!
            </h1>
            <p className="mt-2 text-sm text-white/75">
              {client.childName} ({client.childAge} yaş)
              {client.diagnosis ? ` · ${client.diagnosis}` : ""} · Mütəxəssis:{" "}
              {client.specialist ?? "—"}
            </p>
          </div>
          <div className="flex gap-2">
            <a
              href="/proqram"
              className="rounded-xl bg-white/15 px-4 py-2.5 text-xs font-bold text-white backdrop-blur hover:bg-white/25"
            >
              Proqram bələdçisi
            </a>
            <button
              type="button"
              onClick={logout}
              className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-ink hover:bg-cream"
            >
              Çıxış
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          {[
            ["Tamamlanan seans", `${completed.length}/${planned}`],
            ["Dinləmə saatı", `${Math.floor(totalMinutes / 60)}s ${totalMinutes % 60}d`],
            ["Hazırkı gün", `${currentDay}`],
            ["Hazırkı mərhələ", `${client.currentPhase}/3`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <p className="text-xs text-white/60">{label}</p>
              <p className="mt-1 text-xl font-extrabold">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <div className="mb-1 flex justify-between text-xs font-semibold text-white/70">
            <span>Ümumi irəliləyiş</span>
            <span>{pct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-amber-soft" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-brand uppercase">
                {selected ? `Bugünkü seans · Gün ${selected.day} · Slot ${selected.slot}` : "Proqram tamamlandı"}
              </p>
              <h2 className="mt-2 text-xl font-extrabold text-ink">
                {selected ? `${selected.minutes} dəqiqə dinləmə` : "Təbrik edirik! 🎉"}
              </h2>
              <p className="mt-2 max-w-lg text-sm text-ink-soft">{selected?.material}</p>
            </div>
            <div className="text-center">
              <p className="font-mono text-4xl font-extrabold tabular-nums text-brand">
                {mm}:{ss}
              </p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  disabled={!selected}
                  className="rounded-lg bg-ink px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
                >
                  {running ? "Fasilə" : "Başla"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSeconds(30 * 60);
                  }}
                  className="rounded-lg border border-ink/15 px-4 py-2 text-xs font-bold"
                >
                  Sıfırla
                </button>
              </div>
            </div>
          </div>

          {selected ? (
            <>
              <div className="mt-6">
                <p className="mb-2 text-xs font-bold tracking-wide text-ink-soft uppercase">
                  Seans sonrası vəziyyət
                </p>
                <div className="flex flex-wrap gap-2">
                  {MOODS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMood(m)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                        mood === m
                          ? "bg-brand text-white"
                          : "border border-ink/10 bg-white text-ink-soft hover:border-brand"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Müşahidələriniz: reaksiya, yeni söz, göz təması, yuxu..."
                  className="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <button
                type="button"
                onClick={checkIn}
                disabled={saving}
                className="mt-4 w-full rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60"
              >
                {saving ? "Qeyd olunur..." : "Seansı tamam kimi işarələ"}
              </button>
              {message ? (
                <p className="mt-3 text-sm font-semibold text-brand-dark">{message}</p>
              ) : null}
            </>
          ) : (
            <p className="mt-4 text-sm text-ink-soft">
              Bütün planlaşdırılan seanslar tamamlandı. Növbəti dövr və monitorinq görüşü üçün
              mütəxəssisinizlə əlaqə saxlayın: 012 499 66 55.
            </p>
          )}
        </Card>

        <Card>
          <h2 className="text-lg font-extrabold text-ink">Həftələr üzrə icra</h2>
          <div className="mt-5 space-y-3">
            {weekly.map((w) => (
              <div key={w.label}>
                <div className="mb-1 flex justify-between text-xs font-semibold text-ink-soft">
                  <span>{w.label}-ci günlər</span>
                  <span>
                    {w.done}/{w.total}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-ink/8">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand to-amber-soft"
                    style={{ width: `${w.total ? (w.done / w.total) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-brand-light/50 p-4 text-sm text-ink-soft">
            <p className="font-bold text-ink">Mərhələ {phase}</p>
            <p className="mt-1">
              {phaseCompleted} / {daysInPhase.length > 0 ? daysInPhase.length : 30} seans tamamlandı.
              Fasilə günlərində beyin qazancları sabitləşdirir — planı dayandırmayın.
            </p>
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-extrabold text-ink">İnkişaf göstəriciləri (0–10 bal)</h2>
        <p className="mt-1 mb-5 text-sm text-ink-soft/80">
          Başlanğıc ölçmə ilə ən son mərhələ ölçməsinin müqayisəsi.
        </p>
        <div className="space-y-4">
          {domainProgress.map((d) => (
            <div key={d.key}>
              <Bar label={`${d.label} · indi ${d.current}/10`} value={d.current} max={10} />
              <p className="mt-1 text-xs text-ink-soft/60">Başlanğıc: {d.baseline}/10</p>
            </div>
          ))}
        </div>
        <ProgressForm
          nextPhase={Math.min(3, (progress.at(-1)?.phase ?? 0) + 1)}
          completedCount={completed.length}
          planned={planned}
        />
      </Card>

      <Card>
        <h2 className="text-lg font-extrabold text-ink">Dinləmə jurnalı</h2>
        <p className="mt-1 mb-4 text-sm text-ink-soft/80">
          Seansı seçib yuxarıdakı paneldən qeyd edin. Tamamlananlar yaşıl rəngdə göstərilir.
        </p>
        <div className="max-h-96 overflow-y-auto rounded-xl border border-ink/8">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-ink/5 text-xs font-bold tracking-wide text-ink-soft uppercase">
              <tr>
                <th className="px-3 py-2">Gün</th>
                <th className="px-3 py-2">Mərhələ</th>
                <th className="px-3 py-2">Tarix</th>
                <th className="px-3 py-2">Vəziyyət</th>
                <th className="px-3 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {list.map((s) => (
                <tr
                  key={s.id}
                  className={`border-t border-ink/5 ${s.completed ? "bg-brand-light/30" : ""}`}
                >
                  <td className="px-3 py-2 font-semibold">
                    {s.day} / {s.slot}
                  </td>
                  <td className="px-3 py-2 text-ink-soft">M{s.phase}</td>
                  <td className="px-3 py-2 text-ink-soft">{s.date}</td>
                  <td className="px-3 py-2">
                    {s.completed ? (
                      <span className="rounded-full bg-brand/15 px-2.5 py-0.5 text-xs font-bold text-brand-dark">
                        ✓ {s.mood ?? "tamam"}
                      </span>
                    ) : (
                      <span className="rounded-full bg-ink/8 px-2.5 py-0.5 text-xs font-bold text-ink-soft">
                        planlaşdırılıb
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(s);
                        setMood(s.mood ?? MOODS[0]);
                        setNotes(s.notes ?? "");
                      }}
                      className="text-xs font-bold text-brand hover:underline"
                    >
                      seç
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {PHASE_TIPS[phase] ? (
        <Card className="border-amber-200 bg-amber-50/50">
          <h2 className="text-lg font-extrabold text-ink">{PHASE_TIPS[phase].title}</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            {PHASE_TIPS[phase].items.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-amber-600">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}
    </div>
  );
}

function ProgressForm({
  nextPhase,
  completedCount,
  planned,
}: {
  nextPhase: number;
  completedCount: number;
  planned: number;
}) {
  const [open, setOpen] = useState(false);
  const [scores, setScores] = useState<Record<string, number>>(
    Object.fromEntries(PROGRESS_DOMAINS.map((d) => [d.key, 5])),
  );
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  async function submit() {
    setStatus("sending");
    const response = await fetch("/api/portal/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phase: nextPhase, scores, note }),
    });
    if (response.ok) {
      setStatus("done");
      setTimeout(() => window.location.reload(), 900);
    } else {
      setStatus("idle");
    }
  }

  if (!open) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-ink/15 p-5">
        <p className="text-sm font-semibold text-ink">
          Mərhələ {nextPhase} ölçməsini qeyd et
          <span className="ml-2 font-normal text-ink-soft/70">
            (tamamlanan: {completedCount}/{planned})
          </span>
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-3 rounded-xl border border-ink/15 px-5 py-2.5 text-xs font-bold hover:border-brand"
        >
          Ölçmə formasını aç
        </button>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl bg-ink/5 p-5">
      <p className="text-sm font-bold text-ink">Mərhələ {nextPhase} yekun ölçməsi</p>
      <div className="mt-4 space-y-3">
        {PROGRESS_DOMAINS.map((d) => (
          <div key={d.key} className="flex items-center gap-3">
            <span className="w-52 shrink-0 text-xs font-semibold text-ink-soft">{d.label}</span>
            <input
              type="range"
              min={0}
              max={10}
              value={scores[d.key]}
              onChange={(e) => setScores({ ...scores, [d.key]: Number(e.target.value) })}
              className="w-full accent-[#0f8f86]"
            />
            <span className="w-8 text-right text-sm font-bold text-ink">{scores[d.key]}</span>
          </div>
        ))}
      </div>
      <textarea
        rows={2}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Qısa qeyd: nə dəyişdi?"
        className="mt-4 w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm"
      />
      <button
        type="button"
        onClick={submit}
        disabled={status === "sending"}
        className="mt-3 rounded-xl bg-brand px-5 py-2.5 text-xs font-bold text-white disabled:opacity-60"
      >
        {status === "sending" ? "Göndərilir..." : status === "done" ? "✓ Qeyd olundu" : "Ölçməni göndər"}
      </button>
    </div>
  );
}
