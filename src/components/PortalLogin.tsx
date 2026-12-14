"use client";

import { useState } from "react";

const input =
  "w-full rounded-xl border border-ink/10 bg-white px-4 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";
const label = "mb-1.5 block text-xs font-bold tracking-wide text-ink-soft uppercase";

export default function PortalLogin() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/portal/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Giriş alınmadı");
      window.location.href = "/portal/panel";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Giriş alınmadı");
      setStatus("idle");
    }
  }

  return (
    <form onSubmit={submit} className="card-shadow rounded-2xl border border-ink/5 bg-white p-6 sm:p-8">
      <h3 className="text-xl font-extrabold text-ink">Valideyn portalına giriş</h3>
      <p className="mt-2 mb-6 text-sm text-ink-soft/80">
        Qeydiyyat kartında verilmiş e-poçt və iştirakçı kodunuzla daxil olun.
      </p>
      <div className="space-y-4">
        <div>
          <label className={label} htmlFor="p-email">
            E-poçt *
          </label>
          <input
            id="p-email"
            type="email"
            required
            className={input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className={label} htmlFor="p-code">
            İştirakçı kodu *
          </label>
          <input
            id="p-code"
            required
            placeholder="SB-2026-XXXX"
            className={input}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </div>
      </div>

      {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-xl bg-brand px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-60"
      >
        {status === "sending" ? "Yoxlanılır..." : "Daxil ol"}
      </button>

      <div className="mt-6 rounded-xl bg-ink/5 p-4 text-xs leading-relaxed text-ink-soft">
        <p className="font-bold text-ink">Nümunə hesab (demo)</p>
        <p className="mt-1">
          E-poçt: <span className="font-mono font-semibold">demo@sasboost.az</span>
          <br />
          Kod: <span className="font-mono font-semibold">SB-2026-0148</span>
        </p>
      </div>
    </form>
  );
}
