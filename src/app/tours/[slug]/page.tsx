// src/app/tours/[slug]/page.tsx
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { getTourBySlug } from "@/lib/api";
import { safeJsonParse, formatCurrency, formatDate } from "@/lib/utils";
import type { Departure, ItineraryDay, PickupPoint } from "@/lib/graphql-types";

import SafeHtml from "@/components/SafeHtml";
import ItineraryTimeline from "@/components/ItineraryTimeline";
import DeparturesTable from "@/components/DeparturesTable";

import {
  FaCalendarAlt,
  FaClock,
  FaFilePdf,
  FaCheckCircle,
  FaTimesCircle,
  FaMapMarkerAlt,
  FaUsers,
  FaChild,
  FaPlane,
  FaCcVisa,
} from "react-icons/fa";

// نقرأ دائمًا من الـ API (ISR مضبوط في api.ts)
export const dynamic = "force-dynamic";

// === SEO ديناميكي ===
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  try {
    const { tour } = await getTourBySlug(params.slug);
    if (!tour) {
      return { title: "الرحلة غير موجودة | زعترة للسياحة" };
    }

    const title = tour.metaTitle || tour.title || "رحلة";
    const description =
      tour.metaDescription ||
      tour.summary?.replace(/<[^>]+>/g, "").substring(0, 155) ||
      "تفاصيل رحلة زعترة للسياحة";

    const ogImage = tour.gallery?.nodes?.[0]?.mediaItemUrl;

    return {
      title: `${title} | زعترة للسياحة`,
      description,
      openGraph: {
        title,
        description,
        images: ogImage
          ? [{ url: ogImage, width: 1200, height: 630, alt: title }]
          : [],
      },
      alternates: { canonical: `/tours/${params.slug}` },
    };
  } catch {
    return {
      title: "خطأ | زعترة للسياحة",
      description: "تعذّر تحميل بيانات الرحلة",
    };
  }
}

// === صفحة التفاصيل ===
export default async function TourDetailPage({ params }: { params: { slug: string } }) {
  let tourRes: Awaited<ReturnType<typeof getTourBySlug>> | null = null;

  try {
    tourRes = await getTourBySlug(params.slug);
  } catch (e) {
    console.error("Failed to fetch tour details:", e);
  }

  const tour = tourRes?.tour;
  if (!tour) {
    notFound();
  }

  // تحويل JSONs بأمان
  const departures = safeJsonParse<Departure[]>(tour.departuresJson) ?? [];
  const itinerary = safeJsonParse<ItineraryDay[]>(tour.itineraryJson) ?? [];
  const pickupPoints = safeJsonParse<PickupPoint[]>(tour.pickupPointsJson) ?? [];

  // Hero
  const heroImageUrl =
    tour.gallery?.nodes?.[0]?.mediaItemUrl ||
    "https://placehold.co/1200x500/a3bffa/ffffff?text=Zaatra+Travel";
  const heroVideoUrl = tour.heroVideo?.mediaItemUrl ?? null;

  // التسعير
  const price = tour.basePrice ?? 0;
  const discount = tour.discountPercent ?? 0;
  const finalPrice = price - price * (discount / 100);

  // زر واتساب (اختياري)
  const waPhone = process.env.NEXT_PUBLIC_WA_PHONE ?? ""; // اتركه فارغ لو مش ضايف رقم
  const waMessage = encodeURIComponent(`مرحبا، أريد الحجز لرحلة: ${tour.title}`);
  const waLink = waPhone ? `https://wa.me/${waPhone}?text=${waMessage}` : null;

  return (
    <div dir="rtl" className="bg-gray-100">
      {/* HERO (فيديو أو صورة) */}
      <div className="relative w-full h-[400px] md:h-[550px] bg-black">
        {heroVideoUrl ? (
          <video
            src={heroVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <Image src={heroImageUrl} alt={tour.title} fill className="object-cover" priority />
        )}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-white text-4xl md:text-6xl font-extrabold drop-shadow-lg">
              {tour.shortTitle || tour.title}
            </h1>
            {tour.subtitle && (
              <p className="text-amber-300 text-xl md:text-2xl mt-4 drop-shadow-md">
                {tour.subtitle}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* المحتوى */}
          <main className="lg:col-span-2 space-y-8">
            {/* الملخص */}
            {tour.summary && (
              <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">عن الرحلة</h2>
                <SafeHtml content={tour.summary} />
              </section>
            )}

            {/* خط السير */}
            <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">
                خط سير الرحلة
              </h2>
              <ItineraryTimeline itinerary={itinerary} />
            </section>

            {/* المواعيد والأسعار */}
            <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">
                المواعيد والأسعار
              </h2>
              <DeparturesTable
                departures={departures}
                basePrice={tour.basePrice}
                currency={tour.currency}
              />
            </section>

            {/* يشمل / لا يشمل */}
            <section className="grid md:grid-cols-2 gap-8">
              {tour.priceIncludes && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                  <h3 className="flex items-center gap-2 text-xl font-bold text-green-700 mb-4">
                    <FaCheckCircle />
                    السعر يشمل
                  </h3>
                  <SafeHtml content={tour.priceIncludes} />
                </div>
              )}
              {tour.priceExcludes && (
                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
                  <h3 className="flex items-center gap-2 text-xl font-bold text-red-700 mb-4">
                    <FaTimesCircle />
                    السعر لا يشمل
                  </h3>
                  <SafeHtml content={tour.priceExcludes} />
                </div>
              )}
            </section>
          </main>

          {/* الشريط الجانبي */}
          <aside className="lg:col-span-1 space-y-6">
            {/* السعر والحجز */}
            <div className="bg-white p-6 rounded-2xl shadow-lg sticky top-24">
              <span className="text-sm text-gray-500">السعر يبدأ من</span>
              <p className="text-4xl font-bold text-indigo-700">
                {formatCurrency(finalPrice, tour.currency)}
              </p>
              {discount > 0 && (
                <span className="text-lg text-gray-500 line-through">
                  {formatCurrency(tour.basePrice, tour.currency)}
                </span>
              )}
              {tour.childPrice != null && (
                <p className="text-md font-medium text-gray-600 mt-2">
                  <FaChild className="inline ml-1 text-indigo-500" />
                  سعر الطفل: {formatCurrency(tour.childPrice, tour.currency)}
                </p>
              )}

              {waLink ? (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full px-6 py-3 rounded-lg font-semibold transition bg-indigo-600 text-white hover:bg-indigo-700 block text-center"
                >
                  احجز الآن عبر واتساب
                </a>
              ) : (
                <button
                  className="mt-6 w-full px-6 py-3 rounded-lg font-semibold transition bg-indigo-600 text-white hover:bg-indigo-700"
                  disabled
                  title="أضف NEXT_PUBLIC_WA_PHONE إلى .env.local لتفعيل واتساب"
                >
                  احجز الآن
                </button>
              )}
            </div>

            {/* تفاصيل سريعة */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">تفاصيل سريعة</h3>
              <ul className="space-y-3 text-gray-700">
                {tour.durationDays != null && (
                  <li className="flex items-center gap-3">
                    <FaClock className="text-indigo-500 w-5" />
                    <strong>المدة:</strong>&nbsp;{tour.durationDays} أيام /{" "}
                    {tour.durationNights ?? Math.max(0, (tour.durationDays ?? 1) - 1)} ليالي
                  </li>
                )}

                {tour.nextDepartureDate && (
                  <li className="flex items-center gap-3">
                    <FaCalendarAlt className="text-indigo-500 w-5" />
                    <strong>أقرب انطلاق:</strong>&nbsp;{formatDate(tour.nextDepartureDate)}
                  </li>
                )}

                {tour.meetingPoint && (
                  <li className="flex items-center gap-3">
                    <FaMapMarkerAlt className="text-indigo-500 w-5" />
                    <strong>نقطة التجمع:</strong>&nbsp;{tour.meetingPoint}
                  </li>
                )}

                {tour.transportType && (
                  <li className="flex items-center gap-3">
                    <FaPlane className="text-indigo-500 w-5" />
                    <strong>المواصلات:</strong>&nbsp;{tour.transportType}
                  </li>
                )}

                {tour.visaRequired != null && (
                  <li className="flex items-center gap-3">
                    <FaCcVisa className="text-indigo-500 w-5" />
                    <strong>التأشيرة:</strong>&nbsp;
                    {tour.visaRequired ? "مطلوبة" : "غير مطلوبة"}
                  </li>
                )}

                {pickupPoints.length > 0 && (
                  <li className="flex items-start gap-3">
                    <FaUsers className="text-indigo-500 w-5 pt-1" />
                    <div>
                      <strong>نقاط التحميل:</strong>
                      <ul className="list-disc pr-5 mt-1 text-sm">
                        {pickupPoints.map((p, i) => (
                          <li key={`${p.pickup_name}-${i}`}>
                            {p.pickup_name}
                            {p.pickup_time ? ` — ${p.pickup_time}` : ""}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                )}
              </ul>

              {tour.brochurePdf?.mediaItemUrl && (
                <Link
                  href={tour.brochurePdf.mediaItemUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition bg-gray-100 text-indigo-700 hover:bg-indigo-100"
                >
                  <FaFilePdf />
                  تحميل بروشور الرحلة
                </Link>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
