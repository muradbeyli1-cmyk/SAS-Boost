import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
  jsonb,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/** Saytdan göndərilən müraciətlər (potensial müştərilər) */
export const leads = pgTable(
  "leads",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    email: text("email"),
    relation: text("relation").default("ana"),
    childName: text("child_name"),
    childAge: integer("child_age"),
    diagnosis: text("diagnosis"),
    city: text("city"),
    message: text("message"),
    preferredContact: text("preferred_contact").default("telefon"),
    source: text("source").default("sayt"),
    track: text("track"),
    assessmentScore: integer("assessment_score"),
    status: text("status").notNull().default("yeni"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("leads_status_idx").on(t.status)],
);

/** Online qiymətləndirmə anketinin nəticələri */
export const assessments = pgTable("assessments", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  childAge: integer("child_age").notNull(),
  diagnosis: text("diagnosis"),
  answers: jsonb("answers").$type<number[]>().notNull(),
  domainScores: jsonb("domain_scores").$type<Record<string, number>>().notNull(),
  totalScore: integer("total_score").notNull(),
  level: text("level").notNull(),
  track: text("track").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Ailə rəyləri — admin təsdiqindən sonra saytda görünür */
export const feedbacks = pgTable(
  "feedbacks",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    city: text("city"),
    childAge: integer("child_age"),
    program: text("program").default("Boost-30"),
    rating: integer("rating").notNull(),
    body: text("body").notNull(),
    status: text("status").notNull().default("gözləmədə"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("feedbacks_status_idx").on(t.status)],
);

/** Proqrama qəbul edilmiş iştirakçılar (portal girişi) */
export const clients = pgTable(
  "clients",
  {
    id: serial("id").primaryKey(),
    code: text("code").notNull(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    childName: text("child_name").notNull(),
    childAge: integer("child_age").notNull(),
    diagnosis: text("diagnosis"),
    track: text("track").notNull().default("Boost-30"),
    startDate: text("start_date").notNull(),
    currentPhase: integer("current_phase").notNull().default(1),
    status: text("status").notNull().default("aktiv"),
    specialist: text("specialist").default("Elnur Hüseynli"),
    baseline: jsonb("baseline").$type<Record<string, number>>(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("clients_email_uidx").on(t.email)],
);

/** Dinləmə seanslarının planı və icrası */
export const listeningSessions = pgTable(
  "listening_sessions",
  {
    id: serial("id").primaryKey(),
    clientId: integer("client_id").notNull(),
    phase: integer("phase").notNull(),
    day: integer("day").notNull(),
    slot: integer("slot").notNull(),
    minutes: integer("minutes").notNull().default(30),
    material: text("material").notNull(),
    status: text("status").notNull().default("planlaşdırılıb"),
    mood: text("mood"),
    notes: text("notes"),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("sessions_client_idx").on(t.clientId)],
);

/** Mərhələ sonlarında ölçülən inkişaf göstəriciləri */
export const progressEntries = pgTable(
  "progress_entries",
  {
    id: serial("id").primaryKey(),
    clientId: integer("client_id").notNull(),
    phase: integer("phase").notNull(),
    scores: jsonb("scores").$type<Record<string, number>>().notNull(),
    note: text("note"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("progress_client_idx").on(t.clientId)],
);

export type Lead = typeof leads.$inferSelect;
export type Assessment = typeof assessments.$inferSelect;
export type Feedback = typeof feedbacks.$inferSelect;
export type Client = typeof clients.$inferSelect;
export type ListeningSession = typeof listeningSessions.$inferSelect;
export type ProgressEntry = typeof progressEntries.$inferSelect;
