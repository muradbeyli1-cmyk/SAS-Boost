import { getClientIdFromCookie } from "@/lib/auth";
import { findClientById, saveProgress } from "@/lib/data";
import { PROGRESS_DOMAINS } from "@/lib/program";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const clientId = await getClientIdFromCookie();
  if (!clientId) return Response.json({ ok: false, error: "Giriş lazımdır." }, { status: 401 });

  const client = await findClientById(clientId);
  if (!client) return Response.json({ ok: false, error: "İştirakçı tapılmadı." }, { status: 401 });

  const body = (await request.json()) as {
    phase?: number;
    scores?: Record<string, number>;
    note?: string;
  };

  const phase = Number(body.phase);
  if (!Number.isFinite(phase) || phase < 1 || phase > 3) {
    return Response.json({ ok: false, error: "Mərhələ seçilməyib." }, { status: 400 });
  }

  const scores: Record<string, number> = {};
  for (const domain of PROGRESS_DOMAINS) {
    const value = Number(body.scores?.[domain.key]);
    if (!Number.isFinite(value) || value < 0 || value > 10) {
      return Response.json({ ok: false, error: "Bütün sahələrə 0–10 bal verin." }, { status: 400 });
    }
    scores[domain.key] = value;
  }

  await saveProgress(clientId, phase, scores, (body.note ?? "").trim().slice(0, 600));
  return Response.json({ ok: true });
}
