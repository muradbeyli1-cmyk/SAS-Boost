import { findClientByEmail, generatePlan, getPortalPlan } from "@/lib/data";
import { setClientCookie } from "@/lib/auth";

export const dynamic = "force-dynamic";

function normalize(value: string): string {
  return value.replace(/[^a-z0-9]/gi, "").toLowerCase();
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; code?: string };
    const email = (body.email ?? "").trim().toLowerCase();
    const code = (body.code ?? "").trim();

    if (!email || !code) {
      return Response.json({ ok: false, error: "E-poçt və giriş kodunu yazın." }, { status: 400 });
    }

    const client = await findClientByEmail(email);
    if (!client) {
      return Response.json(
        { ok: false, error: "Bu e-poçt ilə iştirakçı tapılmadı." },
        { status: 401 },
      );
    }

    if (normalize(code) !== normalize(client.code)) {
      return Response.json({ ok: false, error: "Giriş kodu yanlışdır." }, { status: 401 });
    }

    await generatePlan(client.id, client.track);
    await setClientCookie(client.id);
    const plan = await getPortalPlan(client);

    return Response.json({ ok: true, client: { id: client.id, name: client.name } });
  } catch (error) {
    console.error("portal login error", error);
    return Response.json({ ok: false, error: "Giriş alınmadı." }, { status: 500 });
  }
}
