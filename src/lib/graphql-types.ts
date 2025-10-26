// src/lib/graphql-types.ts

// ================================
// 1) أنواع البيانات الأساسية
// ================================

export type MediaItem = Readonly<{
  mediaItemUrl: string;
  altText?: string | null;
}>;

// حالة الخانة status للمغادرات (مرن لكن مقيّد بالقيم المعروفة)
export type DepartureStatus =
  | "available"
  | "few_seats"
  | "sold_out"
  | (string & {}); // يسمح بقيم إضافية مستقبلًا بدون كسر الأنواع

export type Departure = Readonly<{
  date: string;                // مثال: "2025-12-15" (ISO)
  seats_available?: number;    // عدد المقاعد المتاحة
  price_override?: number;     // سعر خاص لهذا التاريخ (يَغلِب basePrice)
  status?: DepartureStatus;    // available | few_seats | sold_out | أخرى
}>;

export type ItineraryDay = Readonly<{
  day_title: string;
  day_desc?: string;
  day_image?: string;          // URL إن وجد
}>;

// نقاط التجمع / التحميل
export type PickupPoint = Readonly<{
  pickup_name: string;
  pickup_time?: string;        // "07:30"
}>;

// ================================
// 2) نوع البطاقة (للشبكة)
// ================================

export type TripCard = Readonly<{
  databaseId: number;
  slug: string;
  title: string;
  shortTitle?: string | null;
  subtitle?: string | null;
  basePrice?: number | null;     // ملاحظة: يمكن توسيعه إلى number|string|null لو احتجت
  currency?: string | null;
  durationDays?: number | null;
  nextDepartureDate?: string | null; // ISO
  gallery?: { nodes: MediaItem[] } | null;
}>;

// ================================
// 3) نوع التفاصيل (صفحة التفاصيل)
// ================================

export type TourDetail = Readonly<{
  databaseId: number;
  slug: string;
  title: string;
  shortTitle?: string | null;
  subtitle?: string | null;
  summary?: string | null;              // HTML

  durationDays?: number | null;
  durationNights?: number | null;
  meetingPoint?: string | null;
  nextDepartureDate?: string | null;

  // JSON strings قادمة من GraphQL — تُحوَّل لاحقًا في الواجهة
  // إلى Arrays عبر safeJsonParse<...>()
  departuresJson?: string | null;       // -> Departure[]
  itineraryJson?: string | null;        // -> ItineraryDay[]
  pickupPointsJson?: string | null;     // -> PickupPoint[]

  basePrice?: number | null;
  childPrice?: number | null;
  discountPercent?: number | null;
  currency?: string | null;

  priceIncludes?: string | null;        // HTML
  priceExcludes?: string | null;        // نص/HTML

  transportType?: string | null;
  visaRequired?: boolean | null;

  gallery?: { nodes: MediaItem[] } | null;
  heroVideo?: { mediaItemUrl: string } | null;
  brochurePdf?: { mediaItemUrl: string } | null;

  metaTitle?: string | null;
  metaDescription?: string | null;
}>;

// ================================
// 4) أنواع الاستجابات (Responses)
// ================================

export type PageInfo = Readonly<{
  hasNextPage: boolean;
  endCursor: string;
  // يمكن إضافة:
  // hasPreviousPage?: boolean;
  // startCursor?: string;
}>;

export type ToursListResponse = Readonly<{
  tours: {
    pageInfo: PageInfo;
    nodes: TripCard[];
  };
}>;

// يُفضَّل السماح بـ null لو لم يُعثر على رحلة بالـ slug
export type TourBySlugResponse = Readonly<{
  tour: TourDetail | null;
}>;
