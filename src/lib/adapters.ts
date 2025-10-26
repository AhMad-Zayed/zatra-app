// src/lib/adapters.ts
// يحوّل GQL TripCard -> Trip (الشكل legacy الذي يستخدمه الفلتر القديم)

import type { Trip } from "@/lib/trips";
import type { TripCard as GqlTripCard } from "@/lib/graphql-types";

function firstImage(gql?: GqlTripCard["gallery"]): string {
  return (
    gql?.nodes?.[0]?.mediaItemUrl ??
    "https://placehold.co/800x600/a3bffa/ffffff?text=Zaatra"
  );
}

/**
 * ملاحظة:
 * - Trip القديم يحتوي خصائص داخل tripDetails (destination, priceFrom, tripType, durationDays, heroImage, ...).
 * - كثير من هذه الحقول غير موجودة في الـ GraphQL الحالي، لذلك نملأها بقيم آمنة (defaults) حتى يشتغل الفلتر والبطاقات القديمة كما هي.
 */
export function toLegacyTrip(gql: GqlTripCard): Trip {
  // السعر: لو مش متوفر في GraphQL نرجعه 0 (أو أي default)
  const price = typeof gql?.basePrice === "number" ? gql.basePrice : 0;

  return {
    // مفاتيح الجذر
    slug: gql.slug || "",
    title: gql.shortTitle || gql.title || "",
    // يمكن تحتفظ بأي مفاتيح إضافية كنت تستخدمها في البطاقة القديمة
    // coverImage: firstImage(gql.gallery),
    // images: (gql.gallery?.nodes ?? []).map(n => n.mediaItemUrl).filter(Boolean),

    // التفاصيل كما يتوقعها الفلتر والبطاقات القديمة
    tripDetails: {
      destination: "",              // GraphQL لا يزوّد destination حالياً
      durationDays: gql.durationDays ?? 0,
      priceFrom: price,
      tripType: [],                 // نتركها مصفوفة فاضية (الفلتر يدعم string|string[])
      description: "",
      includes: [],
      excludes: [],

      heroImage: { node: { sourceUrl: firstImage(gql.gallery) } },

      departures: [],               // ليست متاحة من Query البطاقات
      isFeatured: false,
      bookableUntil: undefined,
    },
  } as Trip;
}

export function toLegacyTrips(list: GqlTripCard[] = []): Trip[] {
  return Array.isArray(list) ? list.map(toLegacyTrip) : [];
}
