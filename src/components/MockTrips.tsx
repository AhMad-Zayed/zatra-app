// lib/trips.ts (نسخة محسّنة)
export type TripStatus = 'متاحة' | 'مقاعد محدودة' | 'انتهت';

export type Trip = {
  title: string;
  slug: string;
  tripDetails: {
    destination: string;
    durationDays: number;
    priceFrom: number;
    heroImage?: { node?: { sourceUrl?: string } };
    departures: {
      depDate: string; // YYYY-MM-DD (تاريخ فقط)
      seatsTotal?: number;
      seatsBooked?: number;
    }[];
    isFeatured: boolean;
    bookableUntil?: string; // YYYY-MM-DD (محلي)
  };
};

// ـــــــــــــــ utils محلية للوقت ـــــــــــــــ
const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
/** تاريخ اليوم المحلي كـ YYYY-MM-DD بدون UTC */
export const todayLocalISO = (now = new Date()): string => {
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  return `${y}-${pad(m)}-${pad(d)}`; // محلي، لا toISOString
};
/** مقارنة سلاسل YYYY-MM-DD مباشرة (قاموسية) */
const cmpDateStr = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

const seatsLeft = (dep: Trip['tripDetails']['departures'][number]) =>
  Math.max(0, (dep.seatsTotal ?? 0) - (dep.seatsBooked ?? 0));

/** أقرب انطلاق قادم محليًا مع مقاعد متاحة */
const nextUpcomingDeparture = (
  deps: Trip['tripDetails']['departures'],
  todayISO: string
) => {
  return deps
    .filter((d) => cmpDateStr(d.depDate, todayISO) >= 0 && seatsLeft(d) > 0)
    .sort((a, b) => cmpDateStr(a.depDate, b.depDate))[0] ?? null;
};

export function getTripStatus(
  trip: Trip,
  now: Date = new Date()
): { status: TripStatus; seatsLeft: number; nextDepDate?: string } {
  const todayISO = todayLocalISO(now);

  // الحجز مسموح حتى نهاية اليوم المحلي
  const bookable =
    !trip.tripDetails.bookableUntil ||
    cmpDateStr(trip.tripDetails.bookableUntil, todayISO) >= 0;

  const upcoming = nextUpcomingDeparture(trip.tripDetails.departures, todayISO);

  if (!bookable || !upcoming) {
    return { status: 'انتهت', seatsLeft: 0 };
  }

  const left = seatsLeft(upcoming);
  if (left <= 10) {
    return { status: 'مقاعد محدودة', seatsLeft: left, nextDepDate: upcoming.depDate };
  }
  return { status: 'متاحة', seatsLeft: left, nextDepDate: upcoming.depDate };
}

export function getActiveTrips(now: Date = new Date()) {
  // احسب الحالة مرة واحدة لكل رحلة
  return MOCK_TRIPS
    .map((t) => ({ trip: t, state: getTripStatus(t, now) }))
    .filter(({ state }) => state.status !== 'انتهت')
    .map(({ trip }) => trip);
}

// --- MOCK_TRIPS كما عندك (مع إمكانية إضافة fallback للصورة عند الاستهلاك) ---
export const MOCK_TRIPS: Trip[] = [
  // ... (نفس بياناتك)
];
