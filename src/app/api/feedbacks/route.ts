import { createFeedback } from "@/lib/data";

export const dynamic = "force-dynamic";

type Body = {
  name?: string;
  city?: string;
  childAge?: number | string;
  program?: string;
  rating?: number | string;
  body?: string;
};

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as Body;
    const name = (data.name ?? "").trim();
    const text = (data.body ?? "").trim();
    const rating = Number(data.rating);
    const childAge = Number(data.childAge);

    if (name.length < 2) {
      return Response.json({ ok: false, error: "Adınızı yazın." }, { status: 400 });
    }
    if (text.length < 20) {
      return Response.json(
        { ok: false, error: "Rəyiniz ən azı 20 simvol olmalıdır." },
        { status: 400 },
      );
    }
    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      return Response.json({ ok: false, error: "Qiymət seçin." }, { status: 400 });
    }

    await createFeedback({
      name,
      city: data.city?.trim() || null,
      childAge: Number.isFinite(childAge) && childAge > 0 ? childAge : null,
      program: data.program || "Boost-30",
      rating,
      body: text,
      status: "gözləmədə",
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("feedback error", error);
    return Response.json({ ok: false, error: "Göndərilmədi, yenidən cəhd edin." }, { status: 500 });
  }
}
