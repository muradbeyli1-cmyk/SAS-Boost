import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import {
  findClientById,
  getPortalPlan,
  listAssessments,
  listClients,
  listFeedbacks,
  listLeads,
} from "@/lib/data";
import { Container } from "@/components/ui";
import AdminBoard, {
  type AssessmentDTO,
  type ClientDTO,
  type FeedbackDTO,
  type LeadDTO,
} from "@/components/AdminBoard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin paneli",
  robots: { index: false, follow: false },
};

const fmt = (d: Date) =>
  new Intl.DateTimeFormat("az-AZ", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);

export default async function AdminPanelPage() {
  if (!(await isAdmin())) redirect("/admin");

  const [leadRows, assessmentRows, feedbackRows, clientRows] = await Promise.all([
    listLeads(),
    listAssessments(),
    listFeedbacks(),
    listClients(),
  ]);

  const plans = await Promise.all(
    clientRows.map(async (c) => {
      const client = await findClientById(c.id);
      if (!client) return null;
      const plan = await getPortalPlan(client);
      return { code: c.code, completed: plan.completed, planned: plan.planned };
    }),
  );

  const leads: LeadDTO[] = leadRows.map((l) => ({
    id: l.id,
    name: l.name,
    phone: l.phone,
    email: l.email,
    relation: l.relation,
    childName: l.childName,
    childAge: l.childAge,
    diagnosis: l.diagnosis,
    city: l.city,
    message: l.message,
    preferredContact: l.preferredContact,
    track: l.track,
    assessmentScore: l.assessmentScore,
    status: l.status,
    createdAt: fmt(l.createdAt),
  }));

  const assessments: AssessmentDTO[] = assessmentRows.map((a) => ({
    id: a.id,
    name: a.name,
    email: a.email,
    phone: a.phone,
    childAge: a.childAge,
    diagnosis: a.diagnosis,
    totalScore: a.totalScore,
    level: a.level,
    track: a.track,
    createdAt: fmt(a.createdAt),
  }));

  const feedbacks: FeedbackDTO[] = feedbackRows.map((f) => ({
    id: f.id,
    name: f.name,
    city: f.city,
    childAge: f.childAge,
    program: f.program,
    rating: f.rating,
    body: f.body,
    status: f.status,
    createdAt: fmt(f.createdAt),
  }));

  const clients: ClientDTO[] = clientRows.map((c) => {
    const plan = plans.find((p) => p?.code === c.code);
    return {
      id: c.id,
      code: c.code,
      name: c.name,
      email: c.email,
      childName: c.childName,
      childAge: c.childAge,
      track: c.track,
      status: c.status,
      currentPhase: c.currentPhase,
      diagnosis: c.diagnosis,
      startDate: c.startDate,
      completed: plan?.completed ?? 0,
      planned: plan?.planned ?? 0,
    };
  });

  return (
    <Container className="py-10">
      <AdminBoard
        leads={leads}
        feedbacks={feedbacks}
        assessments={assessments}
        clients={clients}
      />
    </Container>
  );
}
