export const SCALE = [
  { value: 0, label: "Heç vaxt" },
  { value: 1, label: "Nadir hallarda" },
  { value: 2, label: "Bəzən" },
  { value: 3, label: "Tez-tez" },
  { value: 4, label: "Həmişə" },
] as const;

export type DomainKey = "attention" | "listening" | "motor" | "social" | "sensory";

export const DOMAIN_META: { key: DomainKey; label: string; hint: string }[] = [
  {
    key: "attention",
    label: "Diqqət və icra funksiyaları",
    hint: "Tapşırığa davam etmə, diqqəti yönəltmə və saxlama bacarığı",
  },
  {
    key: "listening",
    label: "Dinləmə və dil",
    hint: "Eşidiləni anlama, yadda saxlama və ifadəli nitq",
  },
  {
    key: "motor",
    label: "Motorika və tarazlıq",
    hint: "Kobud və incə motor bacarıqları, bədən koordinasiyası",
  },
  {
    key: "social",
    label: "Emosiya və sosial ünsiyyət",
    hint: "Duyğu tənzimi, göz təması, yaşıtlarla münasibət",
  },
  {
    key: "sensory",
    label: "Hissi emal",
    hint: "Səsə, toxunuşa və vizual stimula reaksiya",
  },
];

export type Question = { id: string; domain: DomainKey; text: string };

export const QUESTIONS: Question[] = [
  { id: "a1", domain: "attention", text: "Tapşırığı başa çatdırmadan yarımçıq buraxır." },
  { id: "a2", domain: "attention", text: "Beş dəqiqədən artıq bir işlə məşğul olmaq çətin olur." },
  { id: "a3", domain: "attention", text: "Orta səs-küy olduğunda diqqəti dərhal dağılır." },
  { id: "l1", domain: "listening", text: "Verilən iki-addımlı göstərişi yadda saxlaya bilmir." },
  { id: "l2", domain: "listening", text: "“Təkrarla” deyəndən sonra danışığı anlamır." },
  { id: "l3", domain: "listening", text: "Söz ehtiyatı azdır, cümlələri çox qurur." },
  { id: "m1", domain: "motor", text: "Nərdivan, tullanma və qaçışda yaşıtlarından geri qalır." },
  { id: "m2", domain: "motor", text: "Düymə, qələm və qaşığı istifadə edərkən əl həssaslığı azdır." },
  { id: "m3", domain: "motor", text: "Tez-tez sərilir, tarazlıq və başgicəllənmədən şikayət edir." },
  { id: "s1", domain: "social", text: "Gözlənilməz dəyişikliklər əsəbilik və ya qıcolma yaradır." },
  { id: "s2", domain: "social", text: "Yaşıtları ilə oyun qurmaqda çətinlik çəkir." },
  { id: "s3", domain: "social", text: "Adı çağrılanda və göz təması qurulması gec reaksiya verir." },
  { id: "y1", domain: "sensory", text: "Bəzi səslərə qarşı qulaqlarını bağlayır və ya əsəbiləşir." },
  { id: "y2", domain: "sensory", text: "Toxunuşa, paltora və ya qida fakturasına qarşı həssasdır." },
  { id: "y3", domain: "sensory", text: "Özünü yelləyir, əllərini sallayır, fırlanmağı sevir." },
];

export const DOMAIN_QUESTIONS: Record<DomainKey, Question[]> = {
  attention: QUESTIONS.filter((q) => q.domain === "attention"),
  listening: QUESTIONS.filter((q) => q.domain === "listening"),
  motor: QUESTIONS.filter((q) => q.domain === "motor"),
  social: QUESTIONS.filter((q) => q.domain === "social"),
  sensory: QUESTIONS.filter((q) => q.domain === "sensory"),
};

export const MAX_PER_DOMAIN = 12;
export const MAX_TOTAL = QUESTIONS.length * 4;

export type AssessmentResult = {
  totalScore: number;
  percent: number;
  level: string;
  levelDetail: string;
  track: string;
  trackName: string;
  recommendation: string;
  domainScores: Record<DomainKey, number>;
  domainPercents: Record<DomainKey, number>;
  strongest: DomainKey;
  weakest: DomainKey;
  urgency: string;
};

const DOMAIN_LABELS_AZ: Record<DomainKey, string> = {
  attention: "Diqqət və icra funksiyaları",
  listening: "Dinləmə və dil",
  motor: "Motorika və tarazlıq",
  social: "Emosiya və sosial ünsiyyət",
  sensory: "Hissi emal",
};

const TRACK_NAMES: Record<string, string> = {
  "Boost-15": "Boost-15 · Short",
  "Boost-30": "Boost-30 · Standard",
  "Boost-45": "Boost-45 · Intensive",
};

export function scoreAssessment(answers: Record<string, number> | number[]): AssessmentResult {
  const ordered = QUESTIONS.map((q) => {
    if (Array.isArray(answers)) return answers[QUESTIONS.indexOf(q)] ?? 0;
    return answers[q.id] ?? 0;
  });

  const domainScores = {} as Record<DomainKey, number>;
  const domainPercents = {} as Record<DomainKey, number>;
  for (const domain of Object.keys(DOMAIN_QUESTIONS) as DomainKey[]) {
    const sum = DOMAIN_QUESTIONS[domain].reduce((acc, q) => {
      const idx = QUESTIONS.indexOf(q);
      return acc + (ordered[idx] ?? 0);
    }, 0);
    domainScores[domain] = sum;
    domainPercents[domain] = Math.round((sum / MAX_PER_DOMAIN) * 100);
  }

  const totalScore = ordered.reduce((a, b) => a + b, 0);
  const percent = Math.round((totalScore / MAX_TOTAL) * 100);

  const entries = Object.entries(domainPercents) as [DomainKey, number][];
  const sorted = [...entries].sort((a, b) => a[1] - b[1]);
  const weakest = sorted[0][0];
  const strongest = sorted[sorted.length - 1][0];

  let level: string;
  let levelDetail: string;
  let track: string;
  let recommendation: string;
  let urgency: string;

  if (totalScore <= 14) {
    level = "1-ci səviyyə — müşahidə";
    levelDetail =
      "Əlamətlər yüngüldür. Bəzi sahələrdə dəstək faydalı ola bilər, lakin təcili müdaxilə lazım deyil.";
    track = "Boost-15";
    recommendation = "Qısa 15 günlük sxem ilə dinləmə fərdiyyətinin inkişafı tövsiyə olunur.";
    urgency = "Gecikməsiz";
  } else if (totalScore <= 29) {
    level = "2-ci səviyyə — orta ehtiyac";
    levelDetail =
      "Bir neçə sahədə inkişaf ehtiyacı görünür. Standart sxem qazancları sabitləşdirməyə kifayət edir.";
    track = "Boost-30";
    recommendation = "30 günlük standart sxem və həftəlik ailə tapşırıqları tövsiyə olunur.";
    urgency = "3–4 həftə içində";
  } else if (totalScore <= 44) {
    level = "3-cü səviyyə — yüksək ehtiyac";
    levelDetail =
      "Funksional sahələrin bir neçəsi eyni vaxtda təsirlənib. Sistemli və uzunmüddətli stimullaşdırma lazımdır.";
    track = "Boost-45";
    recommendation =
      "45 günlük intensiv sxem, paralel nitq terapiyası və sensor-inteqrasiya seansları tövsiyə olunur.";
    urgency = "2 həftə içində";
  } else {
    level = "4-cü səviyyə — çox yüksək ehtiyac";
    levelDetail =
      "Hissi emal və kommunikasiya sahələrində geniş ehtiyac var. Kompleks yanaşma ən yaxşı nəticəni verir.";
    track = "Boost-45";
    recommendation =
      "45 günlük intensiv sxem + iki təkrar dövr, həkim və defektoloq nəzarəti ilə paralel aparılmalıdır.";
    urgency = "Mümkün olan ən qısa vaxtda";
  }

  return {
    totalScore,
    percent,
    level,
    levelDetail,
    track,
    trackName: TRACK_NAMES[track] ?? track,
    recommendation,
    domainScores,
    domainPercents,
    weakest,
    strongest,
    urgency,
  };
}

export function domainLabel(key: string): string {
  return DOMAIN_LABELS_AZ[key as DomainKey] ?? key;
}

export function trackName(code: string): string {
  return TRACK_NAMES[code] ?? code;
}
