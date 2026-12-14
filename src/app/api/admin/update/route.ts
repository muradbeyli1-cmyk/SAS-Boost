import { isAdmin } from "@/lib/auth";
import { updateFeedbackStatus, updateLeadStatus } from "@/lib/data";

export const dynamic = "force-dynamic";

const LEAD_STATUSES = ["yeni", "əlaqə saxlanıldı", "qəbul edilib", "imtina edilib"];
const FEEDBACK_STATUSES = ["gözləmədə", "təsdiqlənib", "rədd edilib"];

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return Response.json({ ok: false, error: "Giriş lazımdır." }, { status: 401 });
  }

  const body = (await request.json()) as { kind?: string; id?: number; status?: string };
  const id = Number(body.id);
  const status = (body.status ?? "").trim();

  if (!Number.isFinite(id) || id <= 0) {
    return Response.json({ ok: false, error: "ID yanlışdır." }, { status: 400 });
  }

  if (body.kind === "lead") {
    if (!LEAD_STATUSES.includes(status)) {
      return Response.json({ ok: false, error: "Status yanlışdır." }, { status: 400 });
    }
    await updateLeadStatus(id, status);
    return Response.json({ ok: true });
  }

  if (body.kind === "feedback") {
    if (!FEEDBACK_STATUSES.includes(status)) {
      return Response.json({ ok: false, error: "Status yanlışdır." }, { status: 400 });
    }
    await updateFeedbackStatus(id, status);
    return Response.json({ ok: true });
  }

  return Response.json({ ok: false, error: "Növ seçilməyib." }, { status: 400 });
}
