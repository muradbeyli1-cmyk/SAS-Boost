import { checkAdminPassword, setAdminCookie } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json()) as { password?: string };
  if (!checkAdminPassword(body.password ?? "")) {
    return Response.json({ ok: false, error: "Şifrə yanlışdır." }, { status: 401 });
  }
  await setAdminCookie();
  return Response.json({ ok: true });
}
