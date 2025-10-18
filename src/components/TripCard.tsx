import { Trip } from "@/lib/trips";
import Image from "next/image";
import Link from "next/link";

export default function TripCard({ trip }: { trip: Trip }) {
  if (!trip || !trip.tripDetails) return null;

  const { tripDetails } = trip;
  const isEnded = false;

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden group flex flex-col transition-transform duration-300 hover:-translate-y-2">
      <Link href={`/trips/${trip.slug}`} className="block">
        <div className="relative h-56 w-full">
          <Image
            src={tripDetails.heroImage?.node?.sourceUrl || ""}
            alt={trip.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute bottom-0 right-0 bg-black/60 text-white px-3 py-1 m-3 rounded-full text-xs font-semibold backdrop-blur-sm">
            {tripDetails.destination}
          </div>
        </div>
      </Link>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
          {trip.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4">{tripDetails.tripType?.join(", ")}</p>
        <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
          <div>
            <span className="text-sm text-gray-500">تبدأ من</span>
            <p className="text-2xl font-bold text-indigo-600">
              ₪{tripDetails.priceFrom.toLocaleString()}
            </p>
          </div>
          <Link
            href={`/trips/${trip.slug}`}
            className="px-5 py-2 rounded-lg font-semibold bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition"
          >
            عرض التفاصيل
          </Link>
        </div>
      </div>
    </div>
  );
}
