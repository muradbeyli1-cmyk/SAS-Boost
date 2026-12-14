import { and, asc, desc, eq, sql } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import { db } from "@/db";
import {
  assessments,
  clients,
  feedbacks,
  leads,
  listeningSessions,
  progressEntries,
  type Client,
  type Feedback,
  type Lead,
  type ListeningSession,
  type ProgressEntry,
} from "@/db/schema";
import { PHASES, PROGRESS_DOMAINS } from "@/lib/program";

export const MATERIALS: Record<number, string> = Object.fromEntries(
  PHASES.map((p) => [p.no, p.material]),
);

export function trackDays(track: string): number {
  if (track === "Boost-45") return 45;
  if (track === "Boost-30") return 30;
  return 15;
}

export function phaseOf(day: number): number {
  if (day <= 15) return 1;
  if (day <= 30) return 2;
  return 3;
}

/** Dinləmə fasilələrini nəzərə alaraq günün təqvimi tarixini hesablayır */
export function dayToDate(start: string, day: number): Date {
  const base = new Date(`${start}T00:00:00`);
  const phase = phaseOf(day);
  const breakDays = phase === 3 ? 56 : phase === 2 ? 28 : 0;
  const offset = day - 1 + breakDays;
  const d = new Date(base);
  d.setDate(d.getDate() + offset);
  return d;
}

export function formatDateAz(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleDateString("az-AZ", { day: "2-digit", month: "long", year: "numeric" });
}

async function countRows(table: PgTable): Promise<number> {
  const rows = await db.select({ n: sql<number>`count(*)::int` }).from(table);
  return rows[0]?.n ?? 0;
}

let seedPromise: Promise<void> | null = null;

export async function ensureSeed(): Promise<void> {
  if (!seedPromise) {
    seedPromise = seed().catch((error) => {
      seedPromise = null;
      console.error("seed failed", error);
    });
  }
  return seedPromise;
}

const DEMO_FEEDBACKS = [
  {
    name: "Nurlan və Aysel Əliyevlər",
    city: "Bakı",
    childAge: 5,
    program: "Boost-45",
    rating: 5,
    status: "təsdiqlənib",
    body:
      "Oğlumuz 3 ildir danışmırdı. İlk dövrdə dəyişiklik görünmürdü, 18-ci gündə bir gecədə “ana” dedi. Bu gün 8-9 sözlü cümlələrlə danışır. SAS-Boost ailəmiz üçün dönüş oldu.",
    createdAt: new Date(Date.now() - 86400000 * 120),
  },
  {
    name: "Səbinə Məmmədova",
    city: "Sumqayıt",
    childAge: 7,
    program: "Boost-30",
    rating: 5,
    status: "təsdiqlənib",
    body:
      "Məktəbdə müəllim “5 dəqiqə otura bilmirdi” deyirdi. Proqramın sonunda 40 dəqiqə sərbəst işləyir. Yuxu problemi də tam aradan qalxdı.",
    createdAt: new Date(Date.now() - 86400000 * 96),
  },
  {
    name: "Eldar Həsənli",
    city: "Gəncə",
    childAge: 4,
    program: "Boost-45",
    rating: 4,
    status: "təsdiqlənib",
    body:
      "Qulaqlıq taxmağa ilk 3 gün razı olmadı, mütəxəssis səviyyəni aşağı salıb oyuna çevirdi. Nəticədə artıq özü xahiş edir. Autizm spektri diaqnozu ilə gəldik, göz təması inanılmaz dərəcədə artıb.",
    createdAt: new Date(Date.now() - 86400000 * 74),
  },
  {
    name: "Gülnar Səfərova",
    city: "Bakı",
    childAge: 6,
    program: "Boost-30",
    rating: 5,
    status: "təsdiqlənib",
    body:
      "Down sindromlu qızım üçün proqrama başladıq. Anlaqlı nitqin inkişafı yanında tarazlıq və pilləkən çıxması xeyli yaxşılaşdı. Mütəxəssisin hər həftə bağlı hesabat göndərməsi bizə çox rahatlıq verdi.",
    createdAt: new Date(Date.now() - 86400000 * 62),
  },
  {
    name: "Rəşad Quliyev",
    city: "Xırdalan",
    childAge: 9,
    program: "Boost-15",
    rating: 4,
    status: "təsdiqlənib",
    body:
      "Yalnız diqqət problemi üçün gəldik, 15 günlük sxem kifayət etdi. Portalda gündəlik qeydləri aparmaq valideyn kimi müşahidə etməyimizi artırdı.",
    createdAt: new Date(Date.now() - 86400000 * 45),
  },
  {
    name: "Könül İsmayılova",
    city: "Bakı",
    childAge: 3,
    program: "Boost-30",
    rating: 5,
    status: "təsdiqlənib",
    body:
      "Səs-küyə həddindən artıq həssalıq əziyyətimiz idi — bazarda, toyda qulaqlarını tutub ağlayırdı. İndi qəhvə maşını işə düşəndə hekayə oxumağa davam edir.",
    createdAt: new Date(Date.now() - 86400000 * 33),
  },
  {
    name: "Aytən Rəhimova",
    city: "Şirvan",
    childAge: 8,
    program: "Boost-45",
    rating: 5,
    status: "təsdiqlənib",
    body:
      "Serbral iflic diaqnozu ilə müraciət etdik. Fizioterapiya ilə paralel apardıq, əl hərəkətləri və dik oturma xeyri görünür. Diqqət mərkəzində hər detalı izah edirlər.",
    createdAt: new Date(Date.now() - 86400000 * 21),
  },
  {
    name: "Orxan və Lalə Əhmədovlar",
    city: "Quba",
    childAge: 5,
    program: "Boost-45",
    rating: 5,
    status: "təsdiqlənib",
    body:
      "İkinci dövrün sonundayıq. Lüğət 40 sözdən 200-ə çıxdı, artıq ehtiyacını söz ilə bildirir — qıcolma demək olar yox olub.",
    createdAt: new Date(Date.now() - 86400000 * 12),
  },
  {
    name: "Zümrüd Bədəlova",
    city: "Mingeçevir",
    childAge: 6,
    program: "Boost-30",
    rating: 5,
    status: "gözləmədə",
    body: "Birinci mərhələ bitdi, artıq tapşırıqları bir dəfədən anlayır. Mütəxəssisə təşəkkür edirəm.",
    createdAt: new Date(Date.now() - 86400000 * 4),
  },
  {
    name: "Səxavət Kərimov",
    city: "Lənkəran",
    childAge: 4,
    program: "Boost-30",
    rating: 4,
    status: "gözləmədə",
    body: "Zavallı olmayan qiymət və isti münasibət. Proqramın başlanğıncını gözləyirik.",
    createdAt: new Date(Date.now() - 86400000 * 2),
  },
];

const DEMO_LEADS: (typeof leads.$inferInsert)[] = [
  {
    name: "Aygün Kazımova",
    phone: "+994 50 312 45 67",
    email: "aygun@example.az",
    relation: "ana",
    childName: "Əhməd",
    childAge: 4,
    diagnosis: "Autizm spektri pozğunluğu",
    city: "Bakı",
    message: "Dil terapiyası ilə paralel aparmaq istəyirik. Qiymət və qrafik haqqında məlumat lazımdır.",
    status: "yeni",
    track: "Boost-45",
    assessmentScore: 47,
    createdAt: new Date(Date.now() - 86400000 * 1),
  },
  {
    name: "Vüqar Osmanov",
    phone: "+994 55 771 20 14",
    email: "vuqar@example.az",
    relation: "ata",
    childName: "Nərmin",
    childAge: 6,
    diagnosis: "Diqqət çatışmazlığı",
    city: "Sumqayıt",
    message: "Məktəbə hazırlıq dövründə diqqət problemi var.",
    status: "əlaqə saxlanıldı",
    track: "Boost-30",
    assessmentScore: 33,
    createdAt: new Date(Date.now() - 86400000 * 3),
  },
  {
    name: "Həqiqət Sultanova",
    phone: "+994 70 440 18 90",
    relation: "nənə",
    childName: "Rəvan",
    childAge: 9,
    diagnosis: "Serbral iflic",
    city: "Şəki",
    message: "Fizioterapiya ilə paralel proqram mümkündür?",
    status: "qəbul edilib",
    track: "Boost-45",
    assessmentScore: 41,
    createdAt: new Date(Date.now() - 86400000 * 9),
  },
];

const DEMO_ASSESSMENTS: (typeof assessments.$inferInsert)[] = [
  {
    name: "Aygün Kazımova",
    email: "aygun@example.az",
    phone: "+994 50 312 45 67",
    childAge: 4,
    diagnosis: "Autizm spektri pozğunluğu",
    answers: [3, 4, 4, 3, 4, 3, 3, 2, 3, 4, 4, 3, 4, 3, 3],
    domainScores: { attention: 11, listening: 10, motor: 8, social: 11, sensory: 10 },
    totalScore: 50,
    level: "4-cü səviyyə — çox yüksək ehtiyac",
    track: "Boost-45",
    createdAt: new Date(Date.now() - 86400000 * 1),
  },
  {
    name: "Vüqar Osmanov",
    email: "vuqar@example.az",
    phone: "+994 55 771 20 14",
    childAge: 6,
    diagnosis: "Diqqət çatışmazlığı",
    answers: [3, 3, 3, 2, 2, 1, 1, 2, 2, 2, 2, 2, 1, 2, 2],
    domainScores: { attention: 9, listening: 5, motor: 5, social: 6, sensory: 5 },
    totalScore: 30,
    level: "3-cü səviyyə — yüksək ehtiyac",
    track: "Boost-30",
    createdAt: new Date(Date.now() - 86400000 * 3),
  },
  {
    name: "Zöhrə Babayeva",
    email: "zohre@example.az",
    childAge: 3,
    diagnosis: "Gec danışma",
    answers: [2, 2, 1, 2, 2, 2, 1, 1, 1, 2, 1, 2, 1, 1, 2],
    domainScores: { attention: 5, listening: 6, motor: 3, social: 5, sensory: 4 },
    totalScore: 23,
    level: "2-ci səviyyə — orta ehtiyac",
    track: "Boost-30",
    createdAt: new Date(Date.now() - 86400000 * 6),
  },
];

async function seed(): Promise<void> {
  const existing = await countRows(feedbacks);
  if (existing > 0) return;

  await db.insert(feedbacks).values(DEMO_FEEDBACKS);
  await db.insert(leads).values(DEMO_LEADS);
  await db.insert(assessments).values(DEMO_ASSESSMENTS);

  const start = new Date();
  start.setDate(start.getDate() - 60);
  const iso = start.toISOString().slice(0, 10);

  const [demo] = await db
    .insert(clients)
    .values({
      code: "SB-2026-0148",
      name: "Aysel Əliyeva",
      email: "demo@sasboost.az",
      phone: "+994 50 499 66 55",
      childName: "Kənan",
      childAge: 5,
      diagnosis: "Autizm spektri pozğunluğu (atipik)",
      track: "Boost-30",
      startDate: iso,
      currentPhase: 2,
      status: "aktiv",
      specialist: "Elnur Hüseynli",
      baseline: { attention: 3, listening: 2, speech: 2, sensory: 3, motor: 4, social: 2 },
    })
    .returning();

  if (demo) {
    await generatePlan(demo.id, demo.track);
    await markCompletedDemoSessions(demo.id);
    await db.insert(progressEntries).values([
      {
        clientId: demo.id,
        phase: 1,
        scores: { attention: 5, listening: 4, speech: 3, sensory: 5, motor: 6, social: 4 },
        note: "Birinci mərhələnin sonunda: yuxu tənzimi normallaşdı, göz təması 3-4 saniyəyə çatıb.",
        createdAt: new Date(Date.now() - 86400000 * 30),
      },
      {
        clientId: demo.id,
        phase: 2,
        scores: { attention: 6, listening: 6, speech: 5, sensory: 7, motor: 7, social: 5 },
        note: "Aktivləşdirmə mərhələsi: yeni sözlər gündə 3-5 ədəd artır, göstərişləri bir dəfədən anlayır.",
        createdAt: new Date(Date.now() - 86400000 * 3),
      },
    ]);
  }

  const secondStart = new Date();
  secondStart.setDate(secondStart.getDate() - 100);
  const [second] = await db
    .insert(clients)
    .values({
      code: "SB-2026-0112",
      name: "Gülnar Səfərova",
      email: "gulnar@example.az",
      phone: "+994 55 200 11 44",
      childName: "Zahra",
      childAge: 6,
      diagnosis: "Down sindromu",
      track: "Boost-45",
      startDate: secondStart.toISOString().slice(0, 10),
      currentPhase: 3,
      status: "tamamlanıb",
      specialist: "Nərmin Abdullayeva",
      baseline: { attention: 3, listening: 3, speech: 2, sensory: 4, motor: 3, social: 4 },
    })
    .returning();

  if (second) {
    await generatePlan(second.id, second.track);
    await db
      .update(listeningSessions)
      .set({ status: "tamamlanıb", completedAt: new Date(), mood: "sakit" })
      .where(eq(listeningSessions.clientId, second.id));
    await db.insert(progressEntries).values({
      clientId: second.id,
      phase: 3,
      scores: { attention: 6, listening: 7, speech: 6, sensory: 7, motor: 6, social: 7 },
      note: "Proqram tamamlandı. Lüğət 200+ söz, 5-6 sözlü cümlə qurur.",
      createdAt: new Date(Date.now() - 86400000 * 6),
    });
  }
}

async function markCompletedDemoSessions(clientId: number): Promise<void> {
  const plan = await db
    .select()
    .from(listeningSessions)
    .where(eq(listeningSessions.clientId, clientId))
    .orderBy(asc(listeningSessions.day), asc(listeningSessions.slot));

  const completedDays = 22;
  const moods = ["sakit", "aktiv", "yorgun", "sakit", "əsəbi", "aktiv"];
  for (const session of plan) {
    if (session.day > completedDays) continue;
    const done = session.day < completedDays || session.slot === 1;
    if (!done) continue;
    const completedAt = new Date();
    completedAt.setDate(completedAt.getDate() - (completedDays - session.day));
    await db
      .update(listeningSessions)
      .set({
        status: "tamamlanıb",
        mood: moods[(session.day + session.slot) % moods.length],
        minutes: 30,
        completedAt,
      })
      .where(eq(listeningSessions.id, session.id));
  }
}

export async function generatePlan(clientId: number, track: string): Promise<void> {
  const already = await db
    .select({ id: listeningSessions.id })
    .from(listeningSessions)
    .where(eq(listeningSessions.clientId, clientId))
    .limit(1);
  if (already.length > 0) return;

  const days = trackDays(track);
  const rows: (typeof listeningSessions.$inferInsert)[] = [];
  for (let day = 1; day <= days; day += 1) {
    const phase = phaseOf(day);
    for (const slot of [1, 2]) {
      rows.push({
        clientId,
        phase,
        day,
        slot,
        minutes: 30,
        material: MATERIALS[phase] ?? "Filtr olunmuş audio material",
      });
    }
  }
  if (rows.length > 0) await db.insert(listeningSessions).values(rows);
}

export async function getApprovedFeedbacks(): Promise<Feedback[]> {
  await ensureSeed();
  return db
    .select()
    .from(feedbacks)
    .where(eq(feedbacks.status, "təsdiqlənib"))
    .orderBy(desc(feedbacks.createdAt))
    .limit(24);
}

export async function getPublicStats(): Promise<{
  approved: Feedback[];
  total: number;
  average: number;
  distribution: Record<string, number>;
}> {
  const rows = await getApprovedFeedbacks();
  const total = rows.length;
  const average = total ? rows.reduce((a, r) => a + r.rating, 0) / total : 0;
  const distribution: Record<string, number> = { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 };
  for (const r of rows) distribution[String(r.rating)] = (distribution[String(r.rating)] ?? 0) + 1;
  return { approved: rows, total, average, distribution };
}

export async function createLead(values: typeof leads.$inferInsert): Promise<Lead> {
  const [row] = await db.insert(leads).values(values).returning();
  return row;
}

export async function saveAssessment(values: typeof assessments.$inferInsert): Promise<void> {
  await db.insert(assessments).values(values);
}

export async function createFeedback(values: typeof feedbacks.$inferInsert): Promise<void> {
  await db.insert(feedbacks).values(values);
}

export async function listLeads(): Promise<Lead[]> {
  await ensureSeed();
  return db.select().from(leads).orderBy(desc(leads.createdAt)).limit(100);
}

export async function listAssessments() {
  await ensureSeed();
  return db.select().from(assessments).orderBy(desc(assessments.createdAt)).limit(60);
}

export async function listFeedbacks(): Promise<Feedback[]> {
  await ensureSeed();
  return db.select().from(feedbacks).orderBy(desc(feedbacks.createdAt)).limit(60);
}

export async function listClients(): Promise<Client[]> {
  await ensureSeed();
  return db.select().from(clients).orderBy(desc(clients.createdAt)).limit(60);
}

export async function updateLeadStatus(id: number, status: string): Promise<void> {
  await db.update(leads).set({ status }).where(eq(leads.id, id));
}

export async function updateFeedbackStatus(id: number, status: string): Promise<void> {
  await db.update(feedbacks).set({ status }).where(eq(feedbacks.id, id));
}

export async function findClientByEmail(email: string): Promise<Client | undefined> {
  const rows = await db
    .select()
    .from(clients)
    .where(sql`lower(${clients.email}) = lower(${email})`)
    .limit(1);
  return rows[0];
}

export async function findClientById(id: number): Promise<Client | undefined> {
  const rows = await db.select().from(clients).where(eq(clients.id, id)).limit(1);
  return rows[0];
}

export type PortalPlan = {
  client: Client;
  sessions: ListeningSession[];
  progress: ProgressEntry[];
  completed: number;
  planned: number;
  totalMinutes: number;
  currentDay: number;
  nextSession?: ListeningSession;
  streak: number;
  weekly: { label: string; done: number; total: number }[];
  domainProgress: { key: string; label: string; baseline: number; current: number }[];
};

export async function getPortalPlan(client: Client): Promise<PortalPlan> {
  let sessions = await db
    .select()
    .from(listeningSessions)
    .where(eq(listeningSessions.clientId, client.id))
    .orderBy(asc(listeningSessions.day), asc(listeningSessions.slot));

  if (sessions.length === 0) {
    await generatePlan(client.id, client.track);
    sessions = await db
      .select()
      .from(listeningSessions)
      .where(eq(listeningSessions.clientId, client.id))
      .orderBy(asc(listeningSessions.day), asc(listeningSessions.slot));
  }

  const progress = await db
    .select()
    .from(progressEntries)
    .where(eq(progressEntries.clientId, client.id))
    .orderBy(asc(progressEntries.phase));

  const completed = sessions.filter((s) => s.status === "tamamlanıb");
  const planned = sessions.length;
  const totalMinutes = completed.length * 30;
  const nextSession = sessions.find((s) => s.status !== "tamamlanıb");

  let currentDay = 1;
  if (completed.length > 0) {
    const lastCompleted = completed.reduce((a, b) => (a.day > b.day ? a : b));
    currentDay = Math.min(lastCompleted.day + 1, planned > 0 ? planned : 1);
  }

  let streak = 0;
  const completedDaySet = new Set(completed.map((s) => s.day));
  for (let day = currentDay - 1; day >= 1; day -= 1) {
    if (completedDaySet.has(day)) streak += 1;
    else break;
  }

  const weeks: { label: string; done: number; total: number }[] = [];
  const totalDays = planned > 0 ? Math.max(...sessions.map((s) => s.day)) : 0;
  for (let w = 0; w < Math.ceil(totalDays / 7); w += 1) {
    const from = w * 7 + 1;
    const to = Math.min((w + 1) * 7, totalDays);
    const inWeek = sessions.filter((s) => s.day >= from && s.day <= to);
    weeks.push({
      label: `${from}–${to}`,
      done: inWeek.filter((s) => s.status === "tamamlanıb").length,
      total: inWeek.length,
    });
  }

  const latest = progress.length > 0 ? progress[progress.length - 1] : undefined;
  const domainProgress = PROGRESS_DOMAINS.map((d) => ({
    key: d.key,
    label: d.label,
    baseline: client.baseline?.[d.key] ?? 0,
    current: latest?.scores?.[d.key] ?? client.baseline?.[d.key] ?? 0,
  }));

  return {
    client,
    sessions,
    progress,
    completed: completed.length,
    planned,
    totalMinutes,
    currentDay,
    nextSession,
    streak,
    weekly: weeks,
    domainProgress,
  };
}

export async function completeSession(
  clientId: number,
  sessionId: number,
  mood: string,
  notes: string,
): Promise<void> {
  const now = new Date();
  await db
    .update(listeningSessions)
    .set({ status: "tamamlanıb", mood, notes: notes || null, completedAt: now, minutes: 30 })
    .where(and(eq(listeningSessions.id, sessionId), eq(listeningSessions.clientId, clientId)));

  const client = await findClientById(clientId);
  if (client) {
    const session = await db
      .select()
      .from(listeningSessions)
      .where(eq(listeningSessions.id, sessionId))
      .limit(1);
    const phase = session[0]?.phase ?? client.currentPhase;
    if (phase !== client.currentPhase) {
      await db.update(clients).set({ currentPhase: phase }).where(eq(clients.id, clientId));
    }
  }
}

export async function saveProgress(
  clientId: number,
  phase: number,
  scores: Record<string, number>,
  note: string,
): Promise<void> {
  await db.insert(progressEntries).values({ clientId, phase, scores, note });
}
