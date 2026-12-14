import { createLead } from "@/lib/data";
import { trackName } from "@/lib/assessment";

export const dynamic = "force-dynamic";

type Body = {
  name?: string;
  phone?: string;
  email?: string;
  relation?: string;
  childName?: string;
  childAge?: number | string;
  diagnosis?: string;
  city?: string;
  message?: string;
  preferredContact?: string;
  track?: string;
  assessmentScore?: number | string;
  source?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Body;
    const name = (body.name ?? "").trim();
    const phone = (body.phone ?? "").trim();

    if (name.length < 2) {
      return Response.json({ ok: false, error: "Ad və soyadınızı yazın." }, { status: 400 });
    }
    if (phone.replace(/\D/g, "").length < 9) {
      return Response.json({ ok: false, error: "Düzgün telefon nömrəsi yazın." }, { status: 400 });
    }

    const childAge = Number(body.childAge);
    const score = Number(body.assessmentScore);

    await createLead({
      name,
      phone,
      email: body.email?.trim() || null,
      relation: body.relation || "ana",
      childName: body.childName?.trim() || null,
      childAge: Number.isFinite(childAge) && childAge > 0 ? childAge : null,
      diagnosis: body.diagnosis?.trim() || null,
      city: body.city?.trim() || null,
      message: body.message?.trim() || null,
      preferredContact: body.preferredContact || "telefon",
      track: body.track ? trackName(body.track) : null,
      assessmentScore: Number.isFinite(score) && score >= 0 ? score : null,
      source: body.source || "sayt",
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("lead error", error);
    return Response.json({ ok: false, error: "Göndərilmədi, yenidən cəhd edin." }, { status: 500 });
  }
}
