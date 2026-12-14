"use client";

import { useState } from "react";

const RELATIONS = ["Ana", "Ata", "Baba / nənə", "Qohum", "Mütəxəssis", "Özüm (böyük)"];
const DIAGNOSES = [
  "Hələ diaqnoz yoxdur",
  "Gec danışıq / dil ləngiliyi",
  "Dil və danışıq pozğunluğu",
  "Autizm spektri pozğunluğu",
  "Atipik autizm",
  "Asparger sindromu",
  "Yaygın inkişaf pozğunluğu",
  "Down sindromu",
  "Serbral iflic (CP)",
  "Diqqət çatışmazlığı / hiperaktivlik",
  "Hissi emal fərqliliyi",
  "Digər",
];
const CONTACTS = ["Telefon zəngi", "WhatsApp", "E-poçt", "Mərkəzdə görüş"];

const input =
  "w-full rounded-xl border border-ink/10 bg-white px-4 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";
const label = "mb-1.5 block text-xs font-bold tracking-wide text-ink-soft uppercase";

export default function LeadForm({
  compact = false,
  defaultTrack,
  defaultScore,
  source = "sayt",
  title = "Pulsuz məsləhət üçün müraciət",
  subtitle = "Formu göndərin — psixoloqumuz 24 saat içində sizinlə əlaqə saxlayır.",
}: {
  compact?: boolean;
  defaultTrack?: string;
  defaultScore?: number;
  source?: string;
  title?: string;
  subtitle?: string;
}) {
  const [state, setState] = useState({
    relation: RELATIONS[0],
    name: "",
    phone: "",
    email: "",
    childName: "",
    childAge: "",
    diagnosis: DIAGNOSES[0],
    city: "Bakı",
    preferredContact: CONTACTS[0],
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  function update(key: keyof typeof state, value: string) {
    setState((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...state, track: defaultTrack, assessmentScore: defaultScore, source }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Xəta");
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Göndərilmədi");
    }
  }

  if (status === "done") {
    return (
      <div className="card-shadow rounded-2xl border border-brand/20 bg-white p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-light text-2xl">
          ✓
        </div>
        <h3 className="text-xl font-extrabold text-ink">Müraciətiniz qeydə alındı</h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Psixoloqumuz 24 saat içində <strong>{state.phone}</strong> nömrəsinə zəng edəcək. Görüşə
          qədər anamnez sorğusunu doldurmağınız söhbəti qısaltsın.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href="/qiymetlendirme"
            className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
          >
            Anamnez anketinə keç
          </a>
          <a href="/proqram" className="rounded-xl border border-ink/15 px-5 py-2.5 text-sm font-bold">
            Proqramı oxu
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card-shadow rounded-2xl border border-ink/5 bg-white p-6 sm:p-8">
      <h3 className="text-xl font-extrabold text-ink">{title}</h3>
      <p className="mt-2 mb-6 text-sm text-ink-soft/80">{subtitle}</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="relation">
            Müraciət edən
          </label>
          <select
            id="relation"
            className={input}
            value={state.relation}
            onChange={(e) => update("relation", e.target.value)}
          >
            {RELATIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="childAge">
            Uşağın yaşı
          </label>
          <input
            id="childAge"
            inputMode="numeric"
            placeholder="məs. 5"
            className={input}
            value={state.childAge}
            onChange={(e) => update("childAge", e.target.value)}
          />
        </div>
        <div>
          <label className={label} htmlFor="name">
            Ad, soyad *
          </label>
          <input
            id="name"
            required
            className={input}
            value={state.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </div>
        <div>
          <label className={label} htmlFor="phone">
            Telefon *
          </label>
          <input
            id="phone"
            required
            inputMode="tel"
            placeholder="+994 50 000 00 00"
            className={input}
            value={state.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </div>
        <div>
          <label className={label} htmlFor="email">
            E-poçt
          </label>
          <input
            id="email"
            type="email"
            className={input}
            value={state.email}
            onChange={(e) => update("email", e.target.value)}
          />
        </div>
        <div>
          <label className={label} htmlFor="childName">
            Uşağın adı
          </label>
          <input
            id="childName"
            className={input}
            value={state.childName}
            onChange={(e) => update("childName", e.target.value)}
          />
        </div>
        <div>
          <label className={label} htmlFor="diagnosis">
            Diaqnoz / əsas şikayət
          </label>
          <select
            id="diagnosis"
            className={input}
            value={state.diagnosis}
            onChange={(e) => update("diagnosis", e.target.value)}
          >
            {DIAGNOSES.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="city">
            Şəhər
          </label>
          <input
            id="city"
            className={input}
            value={state.city}
            onChange={(e) => update("city", e.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="preferredContact">
            Əlaqə forması
          </label>
          <div className="flex flex-wrap gap-2">
            {CONTACTS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => update("preferredContact", c)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  state.preferredContact === c
                    ? "bg-brand text-white"
                    : "border border-ink/10 bg-white text-ink-soft hover:border-brand"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        {compact ? null : (
          <div className="sm:col-span-2">
            <label className={label} htmlFor="message">
              Qısa qeyd
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Hansı sahələrdə çətinlik yaşayırsınız, hansı mütəxəssislərlə işləyirsiniz?"
              className={input}
              value={state.message}
              onChange={(e) => update("message", e.target.value)}
            />
          </div>
        )}
      </div>

      {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-60"
      >
        {status === "sending" ? "Göndərilir..." : "Müraciəti göndər"}
      </button>
      <p className="mt-3 text-center text-xs text-ink-soft/60">
        Məlumatlarınız üçüncü şəxslərlə paylaşılmır. Müraciət heç bir öhdəlik yaratmır.
      </p>
    </form>
  );
}
