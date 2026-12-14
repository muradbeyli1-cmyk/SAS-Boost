import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getClientIdFromCookie } from "@/lib/auth";
import { Container, SectionTitle, Badge, Card } from "@/components/ui";
import PortalLogin from "@/components/PortalLogin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Valideyn portalı",
  description: "SAS-Boost iştirakçı portalı: dinləmə planı, seans qeydləri və inkişaf qrafiki.",
};

export default async function PortalPage() {
  const clientId = await getClientIdFromCookie();
  if (clientId) redirect("/portal/panel");

  return (
    <>
      <section className="brand-gradient wave-grid py-14 text-white">
        <Container>
          <Badge tone="amber">İştirakçı girişi</Badge>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Valideyn portalı
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
            Proqrama qəbul edildiyiniz gün bütün plan rəqəmsal gündəliyə köçürülür. Hər seansdan
            sonra vəziyyəti qeyd edin — mütəxəssisiniz hər səhər müşahidələrinizi baxır.
          </p>
        </Container>
      </section>

      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <SectionTitle
              eyebrow="Portalda nə var"
              title="Proqramın rəqəmsal yoldaşı"
              subtitle="Portal dünyada istifadə olunan tibbi-təhsil tracking sistemi modelində qurulub."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["🎧", "Dinləmə planı", "Bütün mərhələ və günlər, material və rejimlə birlikdə."],
                ["⏱️", "Seans taymeri", "30 dəqiqə sayğac və seans sonu siqnalı."],
                ["📝", "Müşahidə jurnalı", "Vəziyyət, yeni sözlər, göz təması və qeydlər."],
                ["📈", "İnkişaf qrafiki", "Başlanğıc ilə hazırkı halın 6 sahə üzrə müqayisəsi."],
                ["👨‍👩‍👧", "Ailə tapşırıqları", "Mərhələyə uyğun ev məşqləri və tövsiyələr."],
                ["🔔", "Mütəxəssis əlaqəsi", "Qeydləriniz müəllimə real vaxtda çatır."],
              ].map(([icon, title, text]) => (
                <Card key={title} className="flex gap-3">
                  <span className="text-xl">{icon}</span>
                  <div>
                    <p className="font-bold text-ink">{title}</p>
                    <p className="mt-1 text-sm text-ink-soft/85">{text}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <PortalLogin />
            <div className="mt-6 rounded-2xl border border-ink/5 bg-white p-6 text-sm leading-relaxed text-ink-soft card-shadow">
              <p className="font-bold text-ink">Kodunuzu itkinsiniz?</p>
              <p className="mt-2">
                Qeydiyyat kartında yazılmış iştirakçı kodunu itirsinizsə{" "}
                <a href="tel:+994124996655" className="font-bold text-brand-dark">
                  012 499 66 55
                </a>{" "}
                nömrəsinə zəng edin və ya{" "}
                <a href="mailto:info@sasboost.az" className="font-bold text-brand-dark">
                  info@sasboost.az
                </a>{" "}
                ünvanına yazın.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
