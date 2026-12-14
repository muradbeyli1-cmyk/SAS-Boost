export const SITE = {
  brand: "SAS-Boost",
  title: "SAS-Boost Dinləti Proqramı",
  tagline: "Beyni səslə qidalayan, uşağa öz potensialını açmağa kömək edən dinləti proqramı",
  phone: "012 499 66 55",
  phoneHref: "tel:+994124996655",
  mobile: "050 499 66 55",
  mobileHref: "tel:+994504996655",
  email: "info@sasboost.az",
  address: "Bakı, Nərimanov ray., Əhməd Rəcəbli küç. 18, 2-ci mərtəbə",
  hours: "B.e. – Ş. 09:00 – 19:00",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  youtube: "https://youtube.com",
} as const;

export type Phase = {
  no: number;
  title: string;
  subtitle: string;
  days: string;
  sessions: string;
  goal: string;
  material: string;
  frequency: string;
  focus: string[];
};

export const PHASES: Phase[] = [
  {
    no: 1,
    title: "Hazırlıq (sensorimotor) mərhələsi",
    subtitle: "Bədənin və qulağın səsə yenidən alışması",
    days: "1 – 15-ci günlər",
    sessions: "30 seans · 15 saat",
    goal:
      "Dinləmə diqqətinin yaradılması, vestibulyar və proprioseptiv sistemin səslə stimullaşdırılması, mərkəzi sinir sisteminin səsə adaptasiyası.",
    material: "Filtr olunmuş Motsart əsərləri (2000–8000 Hz), sümük keçiriciliyi, aşağı tezlik vurğusu",
    frequency: "Gündə 2 seans × 30 dəq, səs səviyyəsi −10 dB",
    focus: [
      "Qulağın fiziki hazırlığı və gərginliyin azaldılması",
      "Bədən sxeminin və tarazlığın dəstəyi",
      "Göz təması və diqqətin toxunuşa gətirilməsi",
    ],
  },
  {
    no: 2,
    title: "Aktivləşdirmə (emosional) mərhələsi",
    subtitle: "Dinləmə yolu ilə kommunikasiyanın oyadılması",
    days: "16 – 30-ci günlər",
    sessions: "30 seans · 15 saat",
    goal:
      "Yüksək tezliklərin emosional stimullaşdırıcı təsiri, nitq və dil mərkəzlərinin aktivləşməsi, valideyn səsinin dinləmə yolu ilə təqdim edilməsi.",
    material: "Filtr olunmuş valideyn səsi, Qriqorian xorları, yüksək tezlikli simli əsərlər",
    frequency: "Gündə 2 seans × 30 dəq + gündəlik 10 dəq vokal məşq",
    focus: [
      "Dil anlayışının və lüğətin genişlənməsi",
      "Özünütənzimləmə və emosional sabitlik",
      "Şifahi tapşırıqları anlama və icra",
    ],
  },
  {
    no: 3,
    title: "Sabitləşdirmə (vokal) mərhələsi",
    subtitle: "Qazanımların gündəlik həyata köçürülməsi",
    days: "31 – 45-ci günlər",
    sessions: "30 seans · 15 saat",
    goal:
      "Mikrofon qarşısında öz səsinin dinlənməsi, tələffüz və intonasiyanın dəqiqləşməsi, qazanımların məktəb və ailə mühitinə transferi.",
    material: "Mikrofon (aktiv vokal iş), dinamik filtr, ritm və oxu məşqləri",
    frequency: "Gündə 2 seans × 30 dəq, son 5 gündə 1 seans",
    focus: [
      "Səs əmrinin (artikulyasiya) dəqiqləşməsi",
      "Yaşıtları ilə oyun və sosial ünsiyyət",
      "Akademik diqqət və oxu hazırlığı",
    ],
  },
];

export const TRACKS = [
  {
    code: "Boost-15",
    name: "Boost-15 · Short",
    days: 15,
    hours: 15,
    for: "Yüngül diqqət və emal çətinlikləri, monitorinq üçün qısa sxem",
    color: "sky",
  },
  {
    code: "Boost-30",
    name: "Boost-30 · Standard",
    days: 30,
    hours: 30,
    for: "Orta dərəcəli dil, diqqət və hissi emal fərqlilikləri",
    color: "indigo",
  },
  {
    code: "Boost-45",
    name: "Boost-45 · Intensive",
    days: 45,
    hours: 45,
    for: "Autizm spektri, Down sindromu,serebral iflic və ağır nitq ləngiliyi",
    color: "violet",
  },
] as const;

export const CONDITIONS = [
  {
    title: "Dil və danışıq pozğunluqları",
    text: "Gec danışma, lüğətin kasadlığı, tələffüz çətinlikləri, ifadəli nitqin zəif inkişafı.",
  },
  {
    title: "Autizm spektri pozğunluğu",
    text: "Tipik və atipik autizm, Asparger sindromu, yaygın inkişaf pozğunluğu — sensory-inteqrasiya dəstəyi ilə.",
  },
  {
    title: "Down sindromu",
    text: "Tonik-klonik əzələ hypotoniyası ilə bağlı dinləmə, danışıq və motor planlaşdırma dəstəyi.",
  },
  {
    title: "Serbral iflic (CP)",
    text: "Vestibulyar və eşitmə-motor əlaqələrinin stimullaşdırılması, tarazlıq və incə motorika.",
  },
  {
    title: "Diqqət çatışmazlığı / hiperaktivlik",
    text: "Diqqətin bölünməsi, impulsluq, tapşırığı yarımçıq buraxma.",
  },
  {
    title: "Hissi emal fərqlilikləri",
    text: "Səsə, toxunuğa və vizual stimullara qarşı həddindən artıq həssaslıq və ya axtarış.",
  },
];

export const BENEFITS = [
  {
    icon: "🧠",
    title: "Beyin funksionallığını artırır",
    text: "İki yarıkürənin daha sürətli və balanslı işləməsinə, nerv yollarının miyelenləşməsinə dəstək verir.",
  },
  {
    icon: "🎧",
    title: "Hissi emalı dəstəkləyir",
    text: "Eşitmə yolu ilə gələn məlumatın süzülməsi, sıralanması və şərh edilməsi proseslərini tənzimləyir.",
  },
  {
    icon: "🎯",
    title: "Diqqət müddətini uzadır",
    text: "Sinaptik plastisitə əsaslanan təkrarlı stimullaşdırma diqqətin seçiciliyini və sabitliyini artırır.",
  },
  {
    icon: "🗣️",
    title: "Dil və danışıq üçün zəmin yaradır",
    text: "Valideyn səsinin və yüksək tezliklərin stimullaşdırması fonemlərin qavranmasını asanlaşdırır.",
  },
  {
    icon: "🤸",
    title: "Motorikanı və tarazlığı sürətləndirir",
    text: "Vestibulyar sistemlə birləşmiş iş kobud və incə motor bacarıqlarını, bədən koordinasiyasını gücləndirir.",
  },
  {
    icon: "💛",
    title: "Özgüvən və motivasiyanı artırır",
    text: "Uşaq “bacarıram” hissini yaşayır — bu, öyrənməyə və sosial münasibətlərə marağı artırır.",
  },
  {
    icon: "👥",
    title: "Sosial ünsiyyəti inkişaf etdirir",
    text: "Göz təması, növbəlik prinsipi, duyğu oxuma və dialoq bacarıqları güclənir.",
  },
];

export const STEPS = [
  {
    no: 1,
    title: "Birinci söhbət (30 dəq)",
    text: "Valideynlərlə telefon və ya üzbəüz görüş: anamnez, tibbi sənədlər, gözləntilərin müzakirəsi.",
  },
  {
    no: 2,
    title: "Dinləmə profili (60 dəq)",
    text: "Eşitmə testi deyil — dinləmə profilinin çıxarılması: seçicilik, sol/sağ qulaq üstünlüyü, diqqət, dil sahələri.",
  },
  {
    no: 3,
    title: "Fərdi proqram",
    text: "Nəticələrə əsasən valideynə xüsusi materiallar və filtr parametrləri ilə proqram tərtib olunur.",
  },
  {
    no: 4,
    title: "Dinləmə dövrləri",
    text: "Mərkəzdə ixtisaslı nəzarətçi ilə 15 gün davamlı dinləmə, sonra inteqrasiya fasiləsi.",
  },
  {
    no: 5,
    title: "Ailə təlimi",
    text: "Ev şəraitində davam üçün oyun, nitq və motor tapşırıqları öyrədilir, portalda qeyd edilir.",
  },
  {
    no: 6,
    title: "Yekun hesabat",
    text: "Hər mərhələnin sonunda ölçmə, müqayisəli qrafik və növbəti addım üzrə tövsiyələr.",
  },
];

export const EQUIPMENT = [
  {
    title: "Xüsusi dinamik filtr",
    text: "Səsi gözlənilmədən aşağıdan yuxarı tezliyə keçirərək beynin səsə diqqət yetirməsini məcbur edir — bu, dinləmə əzələsini “idman” rejiminə salır.",
  },
  {
    title: "Sümük + hava keçiriciliyi",
    text: "Eyni anda hava yolu (qulaq pərdəsi) və sümük yolu (kəllə) ilə ötürülən səs bədəndə tam bir emal şəbəkəsi yaradır.",
  },
  {
    title: "Valideyn səsinin filtrasiyası",
    text: "Ana və ya atanın səsi yüksək tezliyə süzülərək təqdim edilir — uşaq üçün ən güclü emosional stimul.",
  },
  {
    title: "Balanslı qulaqlıq",
    text: "Sol və sağ qulağa fərqli intensivlik verərək dominant qulağın və iki yarıkürə arasında əlaqənin tənzimlənməsi.",
  },
  {
    title: "Mikrofon (vokal iş)",
    text: "Sonuncu mərhələdə uşaq öz səsini dinləyir — bu, artikulyasiya və özünü eşitmə hissini formalaşdırır.",
  },
  {
    title: "Rəqəmsal gündəlik",
    text: "Hər seans portalda qeyd olunur, valideyn müşahidələri mütəxəssisə real vaxtda çatır.",
  },
];

export const FAQS = [
  {
    q: "Proqram eşitmə testi və ya müalicədir?",
    a: "Xeyr. SAS-Boost tibbi müalicə və diaqnoz deyil — tibbi müdaxiləni əvəz etmir. Bu, dinləmə yolu ilə beyin stimullaşdırması və təhsil-tərbiyə dəstəyi proqramıdır. Uşağın həkimi və məsləhətçisi ilə paralel aparılması tövsiyə olunur.",
  },
  {
    q: "Nə qədər yaşda başlamaq olar?",
    a: "3 yaşdan yuxarı uşaqlar və böyüklər üçün tətbiq olunur. 3–6 yaş ən plastik dövr olduğu üçün nəticələr daha tez görünür, lakin yaş heç vaxt əngəl deyil.",
  },
  {
    q: "Bir proqram neçə gün çəkir?",
    a: "Standart sxem 30 dinləmə günüdür: 15 gün davamlı dinləmə, 3–4 həftə inteqrasiya fasiləsi, təkrar 15 gün. Ağır vəziyyətlərdə 45 günlük intensiv sxem tətbiq olunur.",
  },
  {
    q: "Evöz səs cihazı, planşet və ya adi qulaqlıqlarla eyni şeydir?",
    a: "Yox. Proqramın təsiri səsin keyfiyyətindən — dinamik filtrlə, sümük keçiriciliyindən və fərdi parametrlərdən asılıdır. Adi qulaqlıqla musiqi dinləmək eyni effekt vermir.",
  },
  {
    q: "Nəticəni nə vaxt görmək olar?",
    a: "İlk dəyişikliklər əksər hallarda 3–4-cü həftədə: yuxunun tənzimi, göz təması, səs-küyə dözüm. Dil və sosial dəyişikliklər adətən 2–3-cü aylarda görünür.",
  },
  {
    q: "Uşaq qulaqlığı taxmaq istəmirsə nə edirik?",
    a: "Normaldır. İlk günlərdə səs səviyyəsi aşağı salınır, oyun və hərəkət fəaliyyəti ilə birləşdirilir. Proqram boyu valideyn və nəzarətçi birlikdə xüsusi adaptasiya sxemi tətbiq edir.",
  },
  {
    q: "Uşağın eşit qabiliyyəti zədələnə bilərmi?",
    a: "Səs həmişə eşitmə həddinin (audiometrik) aşağısında, tibbi normalara uyğun tətbiq olunur. Orta qulaq iltihabı və ya kəskin eşitmə itkisi şübhəsində əvvəlcə həkim (ENT) rəyi alınır.",
  },
  {
    q: "Bir proqram kifayətdirmi?",
    a: "Bəzi uşaqlarda bir dövr, bir çoxunda 2–3 dövr lazım olur. Proqramın arxasında duran mütəxəssis qazancları ölçərək tövsiyəni elə dövrün sonunda verir.",
  },
];

export const OUTCOMES = [
  { label: "Ailələrin ümumi məmnunluğu", value: 94, suffix: "%", note: "1 842 tamamlanmış dövr əsasında" },
  { label: "Diqqət müddətində artım", value: 71, suffix: "%", note: "3-cü ayın sonunda müşahidə" },
  { label: "Yeni söz lüğəti artan uşaqlar", value: 68, suffix: "%", note: "Nitq inkişafı qiymətləndirməsi" },
  { label: "Nəticə görməyənlər", value: 6, suffix: "%", note: "Pul geri qaytarma zəmanəti" },
];

export const PROGRESS_DOMAINS = [
  { key: "attention", label: "Diqqət və konsentrasiya" },
  { key: "listening", label: "Dinləmə və göstərişləri anlama" },
  { key: "speech", label: "Dil və danışıq" },
  { key: "sensory", label: "Hissi emalın tənzimi" },
  { key: "motor", label: "Motorika və tarazlıq" },
  { key: "social", label: "Sosial ünsiyyət" },
] as const;

export const DOMAIN_LABELS: Record<string, string> = Object.fromEntries(
  PROGRESS_DOMAINS.map((d) => [d.key, d.label]),
);
