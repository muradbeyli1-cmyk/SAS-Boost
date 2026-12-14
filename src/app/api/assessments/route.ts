import { saveAssessment } from "@/lib/data";
import { QUESTIONS, scoreAssessment } from "@/lib/assessment";

export const dynamic = "force-dynamic";

type Body = {
  name?: string;
  email?: string;
  phone?: string;
  childAge?: number | string;
  diagnosis?: string;
  answers?: number[];
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Body;
    const answers = Array.isArray(body.answers) ? body.answers : [];

    if (answers.length !== QUESTIONS.length) {
      return Response.json(
        { ok: false, error: "Bütün suallara cavab verin." },
        { status: 400 },
      );
    }
    if (answers.some((a) => typeof a !== "number" || a < 0 || a > 4)) {
      return Response.json({ ok: false, error: "Cavablar düzgün deyil." }, { status: 400 });
    }

    const childAge = Number(body.childAge);
    if (!Number.isFinite(childAge) || childAge < 1 || childAge > 99) {
      return Response.json({ ok: false, error: "Uşağın yaşını yazın." }, { status: 400 });
    }

    const name = (body.name ?? "").trim();
    if (name.length < 2) {
      return Response.json({ ok: false, error: "Adınızı yazın." }, { status: 400 });
    }

    const result = scoreAssessment(answers);
    await saveAssessment({
      name,
      email: body.email?.trim() || null,
      phone: body.phone?.trim() || null,
      childAge,
      diagnosis: body.diagnosis?.trim() || null,
      answers,
      domainScores: result.domainScores,
      totalScore: result.totalScore,
      level: result.level,
      track: result.trackName,
    });

    return Response.json({ ok: true, result });
  } catch (error) {
    console.error("assessment error", error);
    return Response.json({ ok: false, error: "Yadda saxlanmadı, yenidən cəhd edin." }, { status: 500 });
  }
}
