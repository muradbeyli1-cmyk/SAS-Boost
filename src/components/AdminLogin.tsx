"use client";

import { useState } from "react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending">("idle");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !data.ok) throw new Error(data.error ?? "Giriş alınmadı");
      window.location.href = "/admin/panel";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Giriş alınmadı");
      setStatus("idle");
    }
  }

  return (
    <form onSubmit={submit} className="card-shadow rounded-2xl border border-ink/5 bg-white p-6 sm:p-8">
      <h3 className="text-xl font-extrabold text-ink">İdarəetmə panelinə giriş</h3>
      <p className="mt-2 mb-6 text-sm text-ink-soft/80">
        Yalnız mərkəz əməkdaşları üçün.
      </p>
      <div>
        <label className="mb-1.5 block text-xs font-bold tracking-wide text-ink-soft uppercase" htmlFor="admin-pass">
          Şifrə
        </label>
        <input
          id="admin-pass"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
      </div>
      {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-xl bg-ink px-6 py-3.5 text-sm font-bold text-white disabled:opacity-60"
      >
        {status === "sending" ? "Yoxlanılır..." : "Daxil ol"}
      </button>
      <p className="mt-4 rounded-xl bg-ink/5 p-3 text-xs text-ink-soft">
        Demo şifrə: <span className="font-mono font-semibold">sasboost2026</span>
      </p>
    </form>
  );
}
