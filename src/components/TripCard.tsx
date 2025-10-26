import Image from "next/image";
import Link from "next/link";
import type { Trip } from "@/lib/trips";

type Props = { trip: Trip };

export default function TripCard({ trip }: Props) {
  const href = `/trips/${trip.slug}`;

  const imageUrl =
    (trip as any)?.coverImage?.node?.sourceUrl ||
    (trip as any)?.images?.[0]?.node?.sourceUrl ||
    "https://placehold.co/600x400/a3bffa/ffffff?text=Zaatra";

  const title = trip.title ?? "رحلة";
  const priceFrom = Number(trip.tripDetails?.priceFrom ?? 0);
  const durationDays = trip.tripDetails?.durationDays;

  return (
    <article className="bg-white rounded-2xl shadow-lg overflow-hidden group flex flex-col transition-transform duration-300 hover:-translate-y-2">
      <div className="relative h-56 w-full">
        <Link href={href} className="block h-full w-full" aria-label={title}>
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
        </Link>
      </div>

      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-extrabold text-gray-900 mb-3">
          <Link href={href} className="hover:underline">
            {title}
          </Link>
        </h3>

        <div className="text-gray-500 mb-3 text-sm">
          {typeof durationDays === "number" ? (
            <span>المدة: {durationDays} أيام</span>
          ) : null}
        </div>

        <div className="mt-auto pt-4 border-top border-gray-100 flex justify-between items-center">
          <div>
            <span className="text-sm text-gray-500">تبدأ من</span>
            <p className="text-2xl font-bold text-indigo-700">
              ₪{priceFrom.toLocaleString("ar-EG")}
            </p>
          </div>

          <Link
            href={href}
            className="px-5 py-2 rounded-lg font-semibold bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition"
            aria-label={`عرض تفاصيل ${title}`}
          >
            عرض التفاصيل
          </Link>
        </div>
      </div>
    </article>
  );
}
