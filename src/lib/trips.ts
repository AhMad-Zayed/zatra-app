// هذا الملف يحتوي على بيانات وهمية وأنواع البيانات للرحلات
// لاحقاً، سيتم استبدال هذا المصدر ببيانات حقيقية من WordPress

export type Trip = {
  title: string;
  slug: string;
  tripDetails: {
    destination: string;
    durationDays: number;
    priceFrom: number;
    tripType: string[]; // ✅ نوع الرحلة (جديد)
    heroImage: {
      node: {
        sourceUrl: string;
      };
    };
    departures: {
      depDate: string; // YYYY-MM-DD
      seatsTotal: number;
      seatsBooked: number;
    }[];
    isFeatured: boolean;
    bookableUntil?: string; // YYYY-MM-DD
    description?: string;
    includes?: string[];
    excludes?: string[];
  };
};

// --- بيانات وهمية ---
export const MOCK_TRIPS: Trip[] = [
  {
    title: "اسطنبول: سحر التاريخ والحداثة",
    slug: "istanbul-summer",
    tripDetails: {
      destination: "تركيا",
      durationDays: 8,
      priceFrom: 3500,
      tripType: ["ثقافية", "تسوق"],
      heroImage: {
        node: {
          sourceUrl:
            "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop",
        },
      },
      departures: [
        { depDate: "2026-06-15", seatsTotal: 40, seatsBooked: 33 },
        { depDate: "2026-07-20", seatsTotal: 40, seatsBooked: 10 },
      ],
      isFeatured: true,
      bookableUntil: "2026-07-15",
      description:
        "رحلة مميزة تجمع بين عبق التاريخ وسحر الحداثة في اسطنبول. اكتشف الأسواق العثمانية، والمعالم التاريخية، وتذوق أشهى المأكولات التركية.",
      includes: ["الإقامة في فندق 4 نجوم", "وجبات الإفطار", "مرشد سياحي"],
      excludes: ["تذاكر الطيران", "المصاريف الشخصية"],
    },
  },
  {
    title: "مغامرة البتراء ووادي رم",
    slug: "petra-adventure",
    tripDetails: {
      destination: "الأردن",
      durationDays: 5,
      priceFrom: 2500,
      tripType: ["مغامرات", "طبيعة"],
      heroImage: {
        node: {
          sourceUrl:
            "https://images.unsplash.com/photo-1551828014-b31c2a12a522?q=80&w=1200&auto=format&fit=crop",
        },
      },
      departures: [{ depDate: "2025-08-10", seatsTotal: 20, seatsBooked: 20 }],
      isFeatured: false,
      bookableUntil: "2025-08-01",
      description:
        "اكتشف البتراء المنحوتة في الصخر واستمتع بتجربة التخييم في وادي رم تحت سماء مرصعة بالنجوم.",
      includes: ["الإقامة في مخيم بدوي", "جولة بسيارات الدفع الرباعي"],
      excludes: ["الوجبات غير المحددة", "النفقات الشخصية"],
    },
  },
  {
    title: "استرخاء على شواطئ شرم الشيخ",
    slug: "sharm-relax",
    tripDetails: {
      destination: "مصر",
      durationDays: 6,
      priceFrom: 2200,
      tripType: ["عائلية", "استجمام"],
      heroImage: {
        node: {
          sourceUrl:
            "https://images.unsplash.com/photo-1574007391955-f85a18a011a6?q=80&w=1200&auto=format&fit=crop",
        },
      },
      departures: [{ depDate: "2026-08-01", seatsTotal: 30, seatsBooked: 15 }],
      isFeatured: true,
      bookableUntil: "2026-07-25",
      description:
        "استمتع بإجازة فاخرة على الشواطئ الذهبية لشرم الشيخ مع أنشطة بحرية مميزة.",
      includes: ["الإقامة في منتجع 5 نجوم", "وجبات كاملة", "أنشطة بحرية"],
      excludes: ["تذاكر الطيران", "الرحلات الاختيارية"],
    },
  },
];

// --- دوال مساعدة ---
const seatsLeft = (dep: Trip["tripDetails"]["departures"][0]) =>
  Math.max(0, (dep.seatsTotal ?? 0) - (dep.seatsBooked ?? 0));

const nextUpcomingDeparture = (
  deps: Trip["tripDetails"]["departures"],
  todayISO: string
) => {
  const today = new Date(todayISO);
  return (
    deps
      .map((d) => ({ ...d, _date: new Date(d.depDate) }))
      .filter((d) => d._date >= today && seatsLeft(d) > 0)
      .sort((a, b) => a._date.getTime() - b._date.getTime())[0] ?? null
  );
};

export function getTripStatus(trip: Trip) {
  const todayISO = new Date().toISOString().slice(0, 10);
  const upcoming = nextUpcomingDeparture(trip.tripDetails.departures, todayISO);
  const isBookable =
    !trip.tripDetails.bookableUntil ||
    new Date(trip.tripDetails.bookableUntil) >= new Date(todayISO);

  if (!upcoming || !isBookable) {
    return { status: "انتهت", seatsLeft: 0 };
  }

  const remainingSeats = seatsLeft(upcoming);
  if (remainingSeats <= 10) {
    return { status: "مقاعد محدودة", seatsLeft: remainingSeats };
  }

  return { status: "متاحة", seatsLeft: remainingSeats };
}

export function getActiveTrips() {
  return MOCK_TRIPS.filter((trip) => getTripStatus(trip).status !== "انتهت");
}
