import Image from "next/image";
import Link from "next/link";
import ReviewsSlider from "@/components/ReviewsSlider";
import FilteredTripList from "@/components/FilteredTripList";

// ✅ نجلب من GraphQL ثم نحوّل إلى Trip[] القديم
import { getToursList } from "@/lib/api";
import { toLegacyTrips } from "@/lib/adapters";
import type { Trip } from "@/lib/trips";

export const dynamic = "force-dynamic";
export const revalidate = 600;

export default async function HomePage() {
  let allActiveTrips: Trip[] = [];

  try {
    const data = await getToursList({ first: 50 });
    const nodes = data?.tours?.nodes ?? [];
    allActiveTrips = toLegacyTrips(nodes); // ⬅️ هنا التحويل إلى Trip[]
  } catch (e) {
    console.error("Failed to fetch tours for home:", e);
    allActiveTrips = []; // حتى لا ينهار SSR
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070&auto=format&fit=crop"
            alt="خلفية لمناظر طبيعية خلابة"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight drop-shadow-lg">
            اكتشف العالم، اصنع ذكريات لا تُنسى
          </h1>
          <p className="text-lg md:text-2xl mb-10 max-w-3xl mx-auto drop-shadow-md">
            نصمم لك تجارب سفر فريدة — مع رحلات داخلية وخارجية تناسب الجميع.
          </p>
          <Link
            href="/#trips"
            className="bg-amber-500 text-indigo-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-400 transition transform hover:scale-105 shadow-xl inline-block"
            aria-label="الانتقال إلى قسم الرحلات"
          >
            استكشف رحلاتنا
          </Link>
        </div>
      </section>

      {/* Trips Section with Filter — التصميم القديم */}
      <section id="trips" className="py-16 md:py-24 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">جميع رحلاتنا القادمة</h2>
            <p className="text-lg text-gray-600 mt-2">استخدم الفلتر الذكي لإيجاد رحلتك المثالية</p>
          </div>

          <FilteredTripList trips={allActiveTrips} />
        </div>
      </section>

      {/* Reviews Slider */}
      <ReviewsSlider />
    </>
  );
}
