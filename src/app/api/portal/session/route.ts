import { getClientIdFromCookie } from "@/lib/auth";
import { completeSession, findClientById } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const clientId = await getClientIdFromCookie();
  if (!clientId) return Response.json({ ok: false, error: "Giriş lazımdır." }, { status: 401 });

  const client = await findClientById(clientId);
  if (!client) return Response.json({ ok: false, error: "İştirakçı tapılmadı." }, { status: 401 });

  const body = (await request.json()) as {
    sessionId?: number;
    mood?: string;
    notes?: string;
  };
  const sessionId = Number(body.sessionId);
  if (!Number.isFinite(sessionId)) {
    return Response.json({ ok: false, error: "Seans seçilməyib." }, { status: 400 });
  }

  const mood = (body.mood ?? "sakit").trim();
  if (mood.length > 40) {
    return Response.json({ ok: false, error: "Vəziyyət qeydi çox uzundur." }, { status: 400 });
  }
  const notes = (body.notes ?? "").trim().slice(0, 600);

  await completeSession(clientId, sessionId, mood, notes);
  return Response.json({ ok: true });
}
