import { redirect } from "next/navigation";
import { getClientIdFromCookie } from "@/lib/auth";
import { findClientById, getPortalPlan } from "@/lib/data";
import { Container } from "@/components/ui";
import PortalDashboard, { type SessionDTO, type ProgressDTO } from "@/components/PortalDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "İştirakçı paneli",
};

export default async function PortalPanelPage() {
  const clientId = await getClientIdFromCookie();
  if (!clientId) redirect("/portal");

  const client = await findClientById(clientId);
  if (!client) redirect("/portal");

  const plan = await getPortalPlan(client);

  const sessions: SessionDTO[] = plan.sessions.map((s) => ({
    id: s.id,
    phase: s.phase,
    day: s.day,
    slot: s.slot,
    minutes: s.minutes,
    material: s.material,
    status: s.status,
    mood: s.mood,
    notes: s.notes,
    completed: s.status === "tamamlanıb",
    date: new Intl.DateTimeFormat("az-AZ", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(new Date(`${client.startDate}T00:00:00`).getTime() + (s.day - 1) * 86400000)),
  }));

  const progress: ProgressDTO[] = plan.progress.map((p) => ({
    phase: p.phase,
    scores: p.scores,
    note: p.note,
    date: new Intl.DateTimeFormat("az-AZ", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(p.createdAt),
  }));

  return (
    <Container className="py-10">
      <PortalDashboard
        client={{
          id: client.id,
          code: client.code,
          name: client.name,
          childName: client.childName,
          childAge: client.childAge,
          track: client.track,
          startDate: client.startDate,
          currentPhase: client.currentPhase,
          status: client.status,
          specialist: client.specialist,
          diagnosis: client.diagnosis,
        }}
        sessions={sessions}
        progress={progress}
        weekly={plan.weekly}
        domainProgress={plan.domainProgress}
      />
    </Container>
  );
}
