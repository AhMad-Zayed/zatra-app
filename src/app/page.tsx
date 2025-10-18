import FilteredTripList from "@/components/FilteredTripList";
import { getActiveTrips } from "@/lib/trips";

export default function HomePage() {
  const trips = getActiveTrips();

  return (
    <>
      <section className="text-center py-16 bg-white">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          اكتشف رحلاتنا
        </h1>
        <p className="text-gray-600">
          اختر وجهتك المفضلة واستمتع بتجربة سفر لا تُنسى
        </p>
      </section>
      <FilteredTripList trips={trips} />
    </>
  );
}
