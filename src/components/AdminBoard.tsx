"use client";

import { useState } from "react";
import { Card, Stars } from "@/components/ui";

export type LeadDTO = {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  relation: string | null;
  childName: string | null;
  childAge: number | null;
  diagnosis: string | null;
  city: string | null;
  message: string | null;
  preferredContact: string | null;
  track: string | null;
  assessmentScore: number | null;
  status: string;
  createdAt: string;
};

export type FeedbackDTO = {
  id: number;
  name: string;
  city: string | null;
  childAge: number | null;
  program: string | null;
  rating: number;
  body: string;
  status: string;
  createdAt: string;
};

export type AssessmentDTO = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  childAge: number;
  diagnosis: string | null;
  totalScore: number;
  level: string;
  track: string;
  createdAt: string;
};

export type ClientDTO = {
  id: number;
  code: string;
  name: string;
  email: string;
  childName: string;
  childAge: number;
  track: string;
  status: string;
  currentPhase: number;
  diagnosis: string | null;
  startDate: string;
  completed: number;
  planned: number;
};

const LEAD_STATUSES = ["yeni", "əlaqə saxlanıldı", "qəbul edilib", "imtina edilib"];
const FEEDBACK_STATUSES = ["gözləmədə", "təsdiqlənib", "rədd edilib"];

export default function AdminBoard({
  leads,
  feedbacks,
  assessments,
  clients,
}: {
  leads: LeadDTO[];
  feedbacks: FeedbackDTO[];
  assessments: AssessmentDTO[];
  clients: ClientDTO[];
}) {
  const [tab, setTab] = useState<"leads" | "assessments" | "feedbacks" | "clients">("leads");
  const [leadState, setLeadState] = useState(leads);
  const [fbState, setFbState] = useState(feedbacks);

  async function update(kind: "lead" | "feedback", id: number, status: string) {
    const response = await fetch("/api/admin/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, id, status }),
    });
    if (!response.ok) return;
    if (kind === "lead") {
      setLeadState((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    } else {
      setFbState((prev) => prev.map((f) => (f.id === id ? { ...f, status } : f)));
    }
  }

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/admin";
  }

  const newLeads = leadState.filter((l) => l.status === "yeni").length;
  const pendingFb = fbState.filter((f) => f.status === "gözləmədə").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-brand uppercase">İdarəetmə paneli</p>
          <h1 className="mt-1 text-2xl font-extrabold text-ink">SAS-Boost admin</h1>
          <p className="mt-1 text-sm text-ink-soft">
            {newLeads} yeni müraciət · {pendingFb} gözləyən rəy · {clients.length} iştirakçı
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-xl border border-ink/15 px-5 py-2.5 text-xs font-bold hover:border-brand"
        >
          Çıxış
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["leads", `Müraciətlər (${leadState.length})`],
            ["assessments", `Anketlər (${assessments.length})`],
            ["feedbacks", `Rəylər (${fbState.length})`],
            ["clients", `İştirakçılar (${clients.length})`],
          ] as const
        ).map(([key, labelText]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              tab === key ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink-soft"
            }`}
          >
            {labelText}
          </button>
        ))}
      </div>

      {tab === "leads" ? (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="text-xs font-bold tracking-wide text-ink-soft uppercase">
              <tr className="border-b border-ink/8">
                <th className="px-2 py-3">Tarix</th>
                <th className="px-2 py-3">Valideyn</th>
                <th className="px-2 py-3">Uşaq</th>
                <th className="px-2 py-3">Əlaqə</th>
                <th className="px-2 py-3">Ehtiyac</th>
                <th className="px-2 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {leadState.map((l) => (
                <tr key={l.id} className="border-b border-ink/5 align-top">
                  <td className="px-2 py-3 whitespace-nowrap text-ink-soft">{l.createdAt}</td>
                  <td className="px-2 py-3">
                    <p className="font-semibold text-ink">{l.name}</p>
                    <p className="text-xs text-ink-soft">
                      {l.relation} · {l.city ?? "—"}
                    </p>
                    {l.message ? (
                      <p className="mt-1 max-w-xs text-xs text-ink-soft/70">{l.message}</p>
                    ) : null}
                  </td>
                  <td className="px-2 py-3">
                    <p className="font-semibold text-ink">{l.childName ?? "—"}</p>
                    <p className="text-xs text-ink-soft">
                      {l.childAge ? `${l.childAge} yaş` : "—"}
                    </p>
                    <p className="text-xs text-ink-soft/70">{l.diagnosis ?? "—"}</p>
                  </td>
                  <td className="px-2 py-3 text-xs text-ink-soft">
                    <p className="font-semibold text-ink">{l.phone}</p>
                    <p>{l.email ?? "—"}</p>
                    <p>{l.preferredContact}</p>
                  </td>
                  <td className="px-2 py-3 text-xs">
                    <p className="font-bold text-ink">{l.assessmentScore ?? "—"}</p>
                    <p className="text-ink-soft">{l.track ?? "—"}</p>
                  </td>
                  <td className="px-2 py-3">
                    <select
                      value={l.status}
                      onChange={(e) => update("lead", l.id, e.target.value)}
                      className="rounded-lg border border-ink/10 px-2 py-1.5 text-xs font-bold"
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ) : null}

      {tab === "assessments" ? (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="text-xs font-bold tracking-wide text-ink-soft uppercase">
              <tr className="border-b border-ink/8">
                <th className="px-2 py-3">Tarix</th>
                <th className="px-2 py-3">Müraciət edən</th>
                <th className="px-2 py-3">Uşaq</th>
                <th className="px-2 py-3">Bal</th>
                <th className="px-2 py-3">Səviyyə</th>
                <th className="px-2 py-3">Tövsiyə</th>
              </tr>
            </thead>
            <tbody>
              {assessments.map((a) => (
                <tr key={a.id} className="border-b border-ink/5">
                  <td className="px-2 py-3 whitespace-nowrap text-ink-soft">{a.createdAt}</td>
                  <td className="px-2 py-3">
                    <p className="font-semibold text-ink">{a.name}</p>
                    <p className="text-xs text-ink-soft">{a.phone ?? a.email ?? "—"}</p>
                  </td>
                  <td className="px-2 py-3 text-ink-soft">
                    {a.childAge} yaş · {a.diagnosis ?? "—"}
                  </td>
                  <td className="px-2 py-3 font-bold text-ink">{a.totalScore}/60</td>
                  <td className="px-2 py-3 text-xs text-ink-soft">{a.level}</td>
                  <td className="px-2 py-3 text-xs font-bold text-brand-dark">{a.track}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ) : null}

      {tab === "feedbacks" ? (
        <div className="grid gap-4 md:grid-cols-2">
          {fbState.map((f) => (
            <Card key={f.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-ink">{f.name}</p>
                  <p className="text-xs text-ink-soft">
                    {f.city ?? "—"} · {f.childAge ? `${f.childAge} yaş` : "—"} · {f.program}
                  </p>
                </div>
                <Stars rating={f.rating} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.body}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {FEEDBACK_STATUSES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => update("feedback", f.id, s)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      f.status === s
                        ? "bg-brand text-white"
                        : "border border-ink/10 text-ink-soft hover:border-brand"
                    }`}
                  >
                    {s}
                  </button>
                ))}
                <span className="ml-auto text-xs text-ink-soft/60">{f.createdAt}</span>
              </div>
            </Card>
          ))}
        </div>
      ) : null}

      {tab === "clients" ? (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="text-xs font-bold tracking-wide text-ink-soft uppercase">
              <tr className="border-b border-ink/8">
                <th className="px-2 py-3">Kod</th>
                <th className="px-2 py-3">Valideyn / uşaq</th>
                <th className="px-2 py-3">Proqram</th>
                <th className="px-2 py-3">İrəliləyiş</th>
                <th className="px-2 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c.id} className="border-b border-ink/5">
                  <td className="px-2 py-3 font-mono text-xs font-bold text-ink">{c.code}</td>
                  <td className="px-2 py-3">
                    <p className="font-semibold text-ink">{c.name}</p>
                    <p className="text-xs text-ink-soft">
                      {c.childName} · {c.childAge} yaş · {c.diagnosis ?? "—"}
                    </p>
                    <p className="text-xs text-ink-soft/60">{c.email}</p>
                  </td>
                  <td className="px-2 py-3 text-xs">
                    <p className="font-bold text-ink">{c.track}</p>
                    <p className="text-ink-soft">Mərhələ {c.currentPhase}</p>
                  </td>
                  <td className="px-2 py-3">
                    <div className="w-32">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-ink/8">
                        <div
                          className="h-full rounded-full bg-brand"
                          style={{
                            width: `${c.planned ? (c.completed / c.planned) * 100 : 0}%`,
                          }}
                        />
                      </div>
                      <p className="mt-1 text-xs text-ink-soft">
                        {c.completed}/{c.planned} seans
                      </p>
                    </div>
                  </td>
                  <td className="px-2 py-3 text-xs font-bold text-ink-soft">{c.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ) : null}
    </div>
  );
}
