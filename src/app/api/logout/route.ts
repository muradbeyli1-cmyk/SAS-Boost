import { clearClientCookie, clearAdminCookie } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST() {
  await clearClientCookie();
  await clearAdminCookie();
  return Response.json({ ok: true });
}
