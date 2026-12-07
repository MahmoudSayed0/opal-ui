// Demo data for the UI preview. Deterministic (seeded) so server and client
// render the same thing. Replace with Supabase queries in the data phase.

import type {
  Application,
  AuditEntry,
  Category,
  DailyPoint,
  Offer,
  Order,
  OrderStatus,
  Provider,
  TimelineEvent,
} from "./types";

/** Fixed "now" so the preview is stable between server and client renders. */
export const NOW = new Date("2026-12-07T14:20:00+02:00");

export const categories: Category[] = [
  { id: "electricity", name: "كهرباء", nameEn: "Electrical" },
  { id: "plumbing", name: "سباكة", nameEn: "Plumbing" },
  { id: "ac", name: "تكييف", nameEn: "Air conditioning" },
  { id: "carpentry", name: "نجارة", nameEn: "Carpentry" },
  { id: "painting", name: "دهانات", nameEn: "Painting" },
  { id: "cleaning", name: "تنظيف", nameEn: "Cleaning" },
  { id: "appliances", name: "أجهزة منزلية", nameEn: "Home appliances" },
  { id: "satellite", name: "دش وستالايت", nameEn: "Satellite" },
  { id: "aluminum", name: "ألوميتال", nameEn: "Aluminum" },
  { id: "gypsum", name: "جبس بورد", nameEn: "Gypsum board" },
  { id: "pest", name: "مكافحة حشرات", nameEn: "Pest control" },
  { id: "moving", name: "نقل أثاث", nameEn: "Furniture moving" },
  { id: "locksmith", name: "مفاتيح وأقفال", nameEn: "Locksmith" },
  { id: "security", name: "كاميرات مراقبة", nameEn: "CCTV cameras" },
];

export const categoryName = (id: string, locale: "ar" | "en" = "ar") => {
  const c = categories.find((x) => x.id === id);
  if (!c) return id;
  return locale === "en" ? c.nameEn : c.name;
};

// ---------------------------------------------------------------- helpers
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
const rand = seeded(20261207);
const pick = <T,>(list: readonly T[]) => list[Math.floor(rand() * list.length)];
/** Fisher-Yates with the seeded generator: same order on server and client. */
function shuffle<T>(list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
const int = (min: number, max: number) =>
  min + Math.floor(rand() * (max - min + 1));
const minutesAgo = (m: number) =>
  new Date(NOW.getTime() - m * 60_000).toISOString();
const daysFromNow = (d: number) =>
  new Date(NOW.getTime() + d * 86_400_000).toISOString();
const uid = (prefix: string, n: number) =>
  `${prefix}-${(n * 7919 + 104729).toString(16).padStart(6, "0")}`;

const places = [
  { governorate: "القاهرة", area: "مدينة نصر" },
  { governorate: "القاهرة", area: "التجمع الخامس" },
  { governorate: "القاهرة", area: "المعادي" },
  { governorate: "القاهرة", area: "مصر الجديدة" },
  { governorate: "القاهرة", area: "شبرا" },
  { governorate: "الجيزة", area: "الشيخ زايد" },
  { governorate: "الجيزة", area: "6 أكتوبر" },
  { governorate: "الجيزة", area: "الدقي" },
  { governorate: "الجيزة", area: "فيصل" },
  { governorate: "الإسكندرية", area: "سموحة" },
  { governorate: "الإسكندرية", area: "سيدي بشر" },
] as const;

const firstNames = [
  "أحمد", "محمد", "محمود", "مصطفى", "كريم", "عمرو", "حسام", "إسلام",
  "طارق", "ياسر", "هاني", "شريف", "وليد", "رامي", "سامح", "عادل",
  "إبراهيم", "خالد", "مينا", "بيشوي", "عبدالرحمن", "يوسف",
];
const lastNames = [
  "صابر", "عبدالعزيز", "الشناوي", "فتحي", "رمضان", "حسنين", "منصور",
  "السيد", "جاد", "عوض", "الجمال", "نصار", "حنفي", "رزق", "قطب",
];
const customerNames = [
  "منى عبدالله", "سارة حسن", "نهى مجدي", "دينا فاروق", "ريهام سمير",
  "هبة الله نبيل", "علياء شوقي", "مريم عادل", "أسماء جمال", "نورهان طارق",
  "عمر الفقي", "حازم البنا", "زياد مراد", "أيمن الحسيني", "شادي لبيب",
];

const problems: Record<string, string[]> = {
  electricity: [
    "النور بيفصل في أوضة النوم كل شوية ومحتاج حد يكشف على الفيشة الرئيسية",
    "عايز أركب نجفة في الريسبشن ومعاها 3 سبوتات",
    "القاطع بيفصل أول ما أشغل السخان",
  ],
  plumbing: [
    "تسريب مية تحت حوض المطبخ والأرض بتغرق",
    "السيفون مش بيقفل والمية شغالة على طول",
    "محتاج تغيير خلاط الحمام كامل",
  ],
  ac: [
    "التكييف بينقط مية من الوحدة الداخلية",
    "تنظيف وشحن فريون لتكييف 2.25 حصان",
  ],
  carpentry: ["باب الأوضة مش بيقفل ومحتاج ضبط مفصلات", "تركيب دولاب جاهز 4 ضلف"],
  painting: ["دهان شقة 3 أوض وصالة بلون واحد", "معالجة رطوبة في حيطة الحمام ودهانها"],
  cleaning: [
    "تنظيف شقة 150 متر بعد التشطيب",
    "تنظيف أنتريه 7 مقاعد وسجادتين",
    "تنظيف شامل قبل العزال",
  ],
  appliances: ["الغسالة مش بتعصر والدرام مش بيلف", "التلاجة مش بتبرد في الفريزر"],
  satellite: ["ضبط الدش على النايل سات وتركيب ريسيفر جديد"],
  aluminum: ["تغيير جوانات شبابيك الألوميتال في 3 أوض"],
  gypsum: ["سقف جبس بورد في الصالة مع إضاءة مخفية"],
  pest: ["رش صراصير للشقة كلها والمطبخ بالذات"],
  moving: ["فك ونقل وتركيب غرفة نوم من المعادي للتجمع"],
  locksmith: ["الباب اتقفل والمفتاح جوه ومحتاج حد يفتح بسرعة"],
  security: ["تركيب 4 كاميرات مراقبة مع شاشة متابعة على الموبايل"],
};

const offerNotes = [
  "أقدر أجي في الميعاد ومعايا العدة كاملة",
  "خبرة طويلة في النوع ده من الأعطال، والسعر شامل المعاينة",
  "هشوف العطل الأول وأأكد معاك التكلفة قبل ما أبدأ",
  "شغل مضمون ونظيف، وبضمان شهر على التصليح",
  "متاح النهارده بعد العصر لو يناسبك",
];

// ---------------------------------------------------------------- providers
const categoryWeights = [
  "electricity", "electricity", "electricity", "plumbing", "plumbing",
  "plumbing", "ac", "ac", "cleaning", "cleaning", "painting", "carpentry",
  "appliances", "appliances", "satellite", "aluminum", "gypsum", "pest",
  "moving", "locksmith", "security", "electricity", "plumbing", "cleaning",
  "ac", "painting", "carpentry", "electricity",
];

export const providers: Provider[] = categoryWeights.map((categoryId, i) => {
  const place = pick(places);
  const reviewsCount = i % 9 === 4 ? 0 : int(3, 140);
  const offersSent = int(6, 220);
  const offersWon = Math.round(offersSent * (0.18 + rand() * 0.45));
  // A handful of subscriptions end soon or already ended.
  const subDays = i % 7 === 3 ? int(1, 5) : i % 11 === 6 ? -int(2, 20) : int(8, 300);
  return {
    id: uid("prv", i + 1),
    name: `${pick(firstNames)} ${pick(lastNames)}`,
    phone: `+2010${int(10000000, 99999999)}`,
    categoryId,
    governorate: place.governorate,
    area: place.area,
    experienceYears: int(1, 22),
    rating: reviewsCount === 0 ? 0 : Math.round((3.6 + rand() * 1.4) * 10) / 10,
    reviewsCount,
    completedJobs: reviewsCount === 0 ? int(0, 2) : reviewsCount + int(2, 60),
    offersSent,
    offersWon,
    isActive: i !== 13,
    isAvailable: rand() > 0.22,
    subscriptionExpiresAt: daysFromNow(subDays),
    lastPaymentAt: minutesAgo(int(3, 50) * 1440),
    joinedAt: minutesAgo(int(10, 240) * 1440),
  };
});

export const providerById = (id: string | null) =>
  providers.find((p) => p.id === id) ?? null;

// ---------------------------------------------------------------- applications
export const applications: Application[] = [
  {
    id: uid("app", 1),
    name: "محمود الشناوي",
    phone: "+201066482913",
    categoryId: "plumbing",
    governorate: "الجيزة",
    area: "فيصل",
    experienceYears: 9,
    bio: "سباك من 9 سنين، شغال في تأسيس الحمامات والمطابخ وتغيير المواسير.",
    submittedAt: minutesAgo(38),
    status: "pending",
    reviewNote: "",
  },
  {
    id: uid("app", 2),
    name: "كريم عوض",
    phone: "+201157320846",
    categoryId: "ac",
    governorate: "القاهرة",
    area: "مدينة نصر",
    experienceYears: 6,
    bio: "فني تكييفات معتمد، تركيب وصيانة وشحن فريون لكل الماركات.",
    submittedAt: minutesAgo(3 * 60 + 12),
    status: "pending",
    reviewNote: "",
  },
  {
    id: uid("app", 3),
    name: "مينا رزق",
    phone: "+201224907715",
    categoryId: "electricity",
    governorate: "الإسكندرية",
    area: "سموحة",
    experienceYears: 12,
    bio: "كهربائي تشطيبات وتأسيس، وتركيب لوحات وعدادات.",
    submittedAt: minutesAgo(9 * 60 + 47),
    status: "pending",
    reviewNote: "",
  },
  {
    id: uid("app", 4),
    name: "عبدالرحمن قطب",
    phone: "+201009183364",
    categoryId: "cleaning",
    governorate: "القاهرة",
    area: "التجمع الخامس",
    experienceYears: 3,
    bio: "فريق تنظيف شقق وفلل بعد التشطيب، ومعانا المعدات والمنظفات.",
    submittedAt: minutesAgo(26 * 60 + 5),
    status: "pending",
    reviewNote: "",
  },
  {
    id: uid("app", 5),
    name: "إسلام نصار",
    phone: "+201281450092",
    categoryId: "painting",
    governorate: "الجيزة",
    area: "6 أكتوبر",
    experienceYears: 15,
    bio: "نقاش ومعالجة رطوبة وورق حائط.",
    submittedAt: minutesAgo(2 * 1440 + 300),
    status: "approved",
    reviewNote: "",
  },
  {
    id: uid("app", 6),
    name: "حسام الجمال",
    phone: "+201143379021",
    categoryId: "locksmith",
    governorate: "القاهرة",
    area: "شبرا",
    experienceYears: 1,
    bio: "فتح أبواب وتغيير كوالين.",
    submittedAt: minutesAgo(3 * 1440 + 90),
    status: "rejected",
    reviewNote: "الصورة الشخصية غير واضحة، يرجى رفع صورة حديثة.",
  },
];

// ---------------------------------------------------------------- orders
const STATUS_PLAN: OrderStatus[] = [
  "awaiting_offers", "awaiting_offers", "awaiting_offers", "awaiting_offers",
  "awaiting_offers", "awaiting_offers", "accepted", "accepted", "accepted",
  "on_the_way", "on_the_way", "in_progress", "in_progress", "in_progress",
  "completed", "completed", "completed", "completed", "completed", "completed",
  "completed", "completed", "completed", "completed", "completed", "completed",
  "cancelled", "cancelled", "cancelled", "expired", "expired", "accepted",
  "completed", "completed", "in_progress", "awaiting_offers", "completed",
  "completed", "cancelled", "completed", "accepted", "completed",
];

const timeSlots = ["10:00 ص - 1:00 م", "1:00 م - 5:00 م", "5:00 م - 9:00 م"];


export const orders: Order[] = STATUS_PLAN.map((status, i) => {
  const categoryId = pick(categoryWeights);
  const place = pick(places);
  const eligible = providers.filter((p) => p.categoryId === categoryId);
  // Open requests are recent; finished ones go back up to 13 days.
  const ageMinutes =
    status === "awaiting_offers"
      ? [4, 11, 27, 64, 190, 420, 15][i % 7]
      : status === "expired"
        ? int(1500, 4000)
        : int(90, 13 * 1440);
  const createdAt = minutesAgo(ageMinutes);
  const createdMs = NOW.getTime() - ageMinutes * 60_000;
  const at = (plusMinutes: number) =>
    new Date(createdMs + plusMinutes * 60_000).toISOString();

  // Requests in sparse categories sometimes get no offers at all.
  const noOffers =
    (status === "awaiting_offers" && i % 3 === 1) || status === "expired";
  const offerCount = noOffers ? 0 : Math.min(eligible.length, int(1, 4));
  const offerers = shuffle(eligible).slice(0, offerCount);
  const hasWinner = !["awaiting_offers", "expired"].includes(status) &&
    !(status === "cancelled" && i % 2 === 0) && offerers.length > 0;
  const winner = hasWinner ? offerers[0] : null;

  const offers: Offer[] = offerers.map((p, j) => ({
    id: uid("ofr", i * 10 + j),
    providerId: p.id,
    price: 150 + int(0, 30) * 25 + (categoryId === "painting" ? 2400 : 0),
    etaMinutes: pick([30, 45, 60, 90, 120]),
    note: pick(offerNotes),
    includesMaterials: rand() < 0.4,
    status: winner
      ? p.id === winner.id
        ? "accepted"
        : "declined"
      : status === "cancelled"
        ? "declined"
        : j === 2
          ? "withdrawn"
          : "active",
    createdAt: at(int(2, 40) + j * 6),
  }));

  const timeline: TimelineEvent[] = [
    { status: "awaiting_offers", at: createdAt },
    ...offers
      .slice()
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      .map((o) => ({ status: "offer" as const, at: o.createdAt, offerId: o.id })),
  ];
  const flow: OrderStatus[] = ["accepted", "on_the_way", "in_progress", "completed"];
  if (winner) {
    const reached = status === "cancelled" ? 1 : flow.indexOf(status) + 1;
    flow.slice(0, reached).forEach((s, k) =>
      timeline.push({ status: s, at: at(55 + k * 70) }),
    );
  }
  if (status === "cancelled") {
    timeline.push({ status: "cancelled", at: at(140) });
  }
  if (status === "expired") {
    timeline.push({ status: "expired", at: at(1440) });
  }

  const cancellation =
    status === "cancelled"
      ? {
          reason: pick([
            "العميل لقى حد قريب منه",
            "الميعاد مش مناسب",
            "الفني اعتذر عن الحضور",
          ]),
          status: "approved" as const,
          requestedBy: i % 2 === 0 ? ("customer" as const) : ("provider" as const),
        }
      : // Two live orders have a pending cancellation to handle.
        i === 9 || i === 12
        ? {
            reason: i === 9 ? "الفني متأخر أكتر من ساعة" : "العميل غير العنوان",
            status: "pending" as const,
            requestedBy: i === 9 ? ("customer" as const) : ("provider" as const),
          }
        : null;

  const preferred = i % 8 === 2 && eligible.length ? eligible[0].id : null;

  return {
    id: uid("ord", i + 1),
    code: `OP-${(48213 + i * 37).toString()}`,
    customerName: pick(customerNames),
    customerPhone: `+2011${int(10000000, 99999999)}`,
    categoryId,
    problem: pick(problems[categoryId] ?? problems.electricity),
    governorate: place.governorate,
    area: place.area,
    scheduledDate: pick(["اليوم", "بكرة", "الثلاثاء 8/12", "الأربعاء 9/12"]),
    scheduledTime: pick(timeSlots),
    status,
    createdAt,
    offersCloseAt: new Date(createdMs + 24 * 3600_000).toISOString(),
    preferredProviderId: preferred,
    providerId: winner?.id ?? null,
    agreedPrice: winner ? offers[0].price : null,
    offers,
    timeline: timeline.sort((a, b) => a.at.localeCompare(b.at)),
    cancellation,
  };
}).sort((a, b) => b.createdAt.localeCompare(a.createdAt));


// ---------------------------------------------------------------- series
export const daily: DailyPoint[] = Array.from({ length: 14 }, (_, k) => {
  const d = new Date(NOW.getTime() - (13 - k) * 86_400_000);
  const weekend = d.getDay() === 5;
  const requests = Math.round((weekend ? 21 : 34) + k * 1.7 + int(-5, 7));
  const accepted = Math.round(requests * (0.62 + rand() * 0.17));
  const completed = Math.max(0, accepted - int(2, 7));
  return { date: d.toISOString(), requests, accepted, completed };
});

// ---------------------------------------------------------------- audit
export const audit: AuditEntry[] = [
  {
    id: uid("aud", 1),
    at: minutesAgo(52),
    actor: "مدير النظام",
    action: "subscription.extended",
    target: providers[2].name,
    detail: "تمديد الاشتراك 3 شهور",
  },
  {
    id: uid("aud", 2),
    at: minutesAgo(4 * 60 + 18),
    actor: "مدير النظام",
    action: "cancellation.resolved",
    target: orders[20]?.code ?? "OP-48900",
    detail: "الموافقة على طلب الإلغاء من العميل",
  },
  {
    id: uid("aud", 3),
    at: minutesAgo(26 * 60),
    actor: "مدير النظام",
    action: "provider.suspended",
    target: providers[13].name,
    detail: "شكاوى متكررة من التأخير",
  },
  {
    id: uid("aud", 4),
    at: minutesAgo(2 * 1440 + 280),
    actor: "مدير النظام",
    action: "application.approved",
    target: "إسلام نصار",
    detail: "دهانات، الجيزة، اشتراك شهر",
  },
  {
    id: uid("aud", 5),
    at: minutesAgo(3 * 1440 + 60),
    actor: "مدير النظام",
    action: "application.rejected",
    target: "حسام الجمال",
    detail: "الصورة الشخصية غير واضحة",
  },
];

// ---------------------------------------------------------------- places (en)
const placeEn: Record<string, string> = {
  "القاهرة": "Cairo",
  "الجيزة": "Giza",
  "الإسكندرية": "Alexandria",
  "مدينة نصر": "Nasr City",
  "التجمع الخامس": "Fifth Settlement",
  "المعادي": "Maadi",
  "مصر الجديدة": "Heliopolis",
  "شبرا": "Shubra",
  "الشيخ زايد": "Sheikh Zayed",
  "6 أكتوبر": "6th of October",
  "الدقي": "Dokki",
  "فيصل": "Faisal",
  "سموحة": "Smouha",
  "سيدي بشر": "Sidi Bishr",
};

/** Area and governorate names in the chosen language. */
export const placeName = (ar: string, locale: "ar" | "en") =>
  locale === "en" ? (placeEn[ar] ?? ar) : ar;
