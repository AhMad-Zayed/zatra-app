import { Trip, getTripStatus } from "@/lib/trips";
import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt, FaClock } from "react-icons/fa";

type Props = { trip: Trip };

const priceFmt = new Intl.NumberFormat("EG", {
  style: "currency",
  currency: "ILS",
  maximumFractionDigits: 0,
});

export default function TripCard({ trip }: Props) {
  if (!trip?.tripDetails) return null;

  const { status, seatsLeft } = getTripStatus(trip);
  const { tripDetails } = trip;

  const href = `/trips/${trip.slug}`;
  const isEnded = status === "انتهت";
  const isLimited = status === "مقاعد محدودة";

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden group flex flex-col transition-transform duration-300 hover:-translate-y-2">
      <div className="relative h-56 w-full">
        <Link href={href} className="block h-full w-full" aria-label={`تفاصيل الرحلة: ${trip.title}`}>
          <Image
            src={
              tripDetails.heroImage?.node?.sourceUrl ||
              "https://placehold.co/600x400/a3bffa/ffffff?text=Zaatra"
            }
            alt={`صورة لرحلة: ${trip.title}`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            // placeholder="empty" // أو استخدم blurDataURL لو وفّرتها
          />
        </Link>

        <div className="absolute top-0 right-0 m-4 flex flex-col items-end gap-2">
          {tripDetails.isFeatured && !isEnded && (
            <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-purple-600 text-white">
              مميزة
            </span>
          )}

          {isLimited && (
            <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-amber-500 text-indigo-900 animate-pulse">
              {typeof seatsLeft === "number" ? `مقاعد محدودة (${seatsLeft})` : "مقاعد محدودة"}
            </span>
          )}

          {isEnded && (
            <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-red-600 text-white">
              انتهت
            </span>
          )}
        </div>
      </div>

      <div className="p-6 flex-grow flex flex-col">
        {tripDetails.tripType?.length ? (
          <span className="text-sm font-semibold text-indigo-600 mb-1">
            {tripDetails.tripType.join(" / ")}
          </span>
        ) : null}

        <h3 className="text-xl font-extrabold text-gray-900 mb-2">
          <Link href={href} className="hover:underline">
            {trip.title}
          </Link>
        </h3>

        <div className="flex items-center text-gray-500 mb-4 text-sm gap-4">
          <span className="inline-flex items-center gap-2">
            <FaMapMarkerAlt className="text-gray-400" aria-hidden />
            {tripDetails.destination}
          </span>

          <span className="inline-flex items-center gap-2">
            <FaClock className="text-gray-400" aria-hidden />
            <time aria-label={`مدة الرحلة ${tripDetails.durationDays} أيام`}>
              {tripDetails.durationDays} أيام
            </time>
          </span>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
          <div>
            <span className="text-sm text-gray-500">تبدأ من</span>
            <p className="text-2xl font-bold text-indigo-700">
              {priceFmt.format(tripDetails.priceFrom)}
            </p>
          </div>

          {isEnded ? (
            <span
              className="px-5 py-2 rounded-lg font-semibold bg-gray-200 text-gray-500 cursor-not-allowed"
              aria-disabled="true"
              title="هذه الرحلة انتهت"
            >
              غير متاح
            </span>
          ) : (
            <Link
              href={href}
              className="px-5 py-2 rounded-lg font-semibold bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition"
              aria-label={`عرض تفاصيل رحلة ${trip.title}`}
            >
              عرض التفاصيل
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
