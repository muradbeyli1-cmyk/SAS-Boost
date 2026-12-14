"use client";

import { useState } from "react";

const PROGRAMS = ["Boost-15", "Boost-30", "Boost-45"];

const input =
  "w-full rounded-xl border border-ink/10 bg-white px-4 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";
const label = "mb-1.5 block text-xs font-bold tracking-wide text-ink-soft uppercase";

export default function FeedbackForm() {
  const [state, setState] = useState({
    name: "",
    city: "",
    childAge: "",
    program: PROGRAMS[1],
    rating: 5,
    body: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/feedbacks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...state, childAge: Number(state.childAge) || null }),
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
        <h3 className="text-xl font-extrabold text-ink">Təşəkkür edirik!</h3>
        <p className="mt-3 text-sm text-ink-soft">
          Rəyiniz qeydə alındı və yoxlamadan sonra saytda dərc olunacaq. Bu, digər ailələr üçün ən
          dəyərli mənbədir.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card-shadow rounded-2xl border border-ink/5 bg-white p-6 sm:p-8">
      <h3 className="text-xl font-extrabold text-ink">Rəyinizi yazın</h3>
      <p className="mt-2 mb-6 text-sm text-ink-soft/80">
        Proqramı bitirmiş valideynlərin təcrübəsi digər ailələr üçün yol göstərir.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="f-name">
            Ad, soyad *
          </label>
          <input
            id="f-name"
            required
            className={input}
            value={state.name}
            onChange={(e) => setState({ ...state, name: e.target.value })}
          />
        </div>
        <div>
          <label className={label} htmlFor="f-city">
            Şəhər
          </label>
          <input
            id="f-city"
            className={input}
            value={state.city}
            onChange={(e) => setState({ ...state, city: e.target.value })}
          />
        </div>
        <div>
          <label className={label} htmlFor="f-age">
            Uşağın yaşı
          </label>
          <input
            id="f-age"
            inputMode="numeric"
            className={input}
            value={state.childAge}
            onChange={(e) => setState({ ...state, childAge: e.target.value })}
          />
        </div>
        <div>
          <label className={label} htmlFor="f-program">
            Proqram
          </label>
          <select
            id="f-program"
            className={input}
            value={state.program}
            onChange={(e) => setState({ ...state, program: e.target.value })}
          >
            {PROGRAMS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <span className={label}>Qiymət *</span>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setState({ ...state, rating: n })}
                aria-label={`${n} ulduz`}
                className={`h-11 w-11 rounded-xl text-xl font-bold transition ${
                  state.rating >= n
                    ? "bg-amber-100 text-amber-600"
                    : "border border-ink/10 bg-white text-ink/25"
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="f-body">
            Rəy *
          </label>
          <textarea
            id="f-body"
            rows={5}
            required
            placeholder="Proqrama necə başladınız, hansı dəyişiklikləri gördünüz?"
            className={input}
            value={state.body}
            onChange={(e) => setState({ ...state, body: e.target.value })}
          />
        </div>
      </div>

      {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-60"
      >
        {status === "sending" ? "Göndərilir..." : "Rəyi göndər"}
      </button>
    </form>
  );
}
