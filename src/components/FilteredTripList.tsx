"use client";

import { useState, useCallback } from "react";
import { Trip } from "@/lib/trips";
import TripCard from "./TripCard";
import TripFilter from "./TripFilter";

type FilterValues = {
  search: string;
  destination: string;
  type: string;
  maxPrice: number;
};

export default function FilteredTripList({ trips }: { trips: Trip[] }) {
  const [filteredTrips, setFilteredTrips] = useState<Trip[]>(trips);

  // ✅ استخدم useCallback لتثبيت المرجع وعدم تحفيز useEffect بلا نهاية
  const handleFilterChange = useCallback(
    (filters: FilterValues) => {
      const newFilteredTrips = trips.filter((trip) => {
        const term = filters.search.trim().toLowerCase();
        const matchesSearch =
          !term ||
          trip.title.toLowerCase().includes(term) ||
          trip.tripDetails.destination.toLowerCase().includes(term);

        const destMatch =
          filters.destination === "all" ||
          trip.tripDetails.destination === filters.destination;

        const typeMatch =
          filters.type === "all" ||
          (trip.tripDetails.tripType || []).includes(filters.type);

        const priceMatch = trip.tripDetails.priceFrom <= filters.maxPrice;

        return matchesSearch && destMatch && typeMatch && priceMatch;
      });

      setFilteredTrips(newFilteredTrips);
    },
    [trips]
  );

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* ✅ تمرير الدالة الثابتة */}
        <TripFilter trips={trips} onFilterChange={handleFilterChange} />

        {filteredTrips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {filteredTrips.map((trip) => (
              <TripCard key={trip.slug} trip={trip} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 mt-12">
            <i className="fas fa-search-minus text-6xl text-gray-300 mb-4"></i>
            <h3 className="text-2xl font-bold text-gray-700">
              لا توجد نتائج تطابق بحثك
            </h3>
            <p className="text-gray-500 mt-2">
              جرّب تغيير خيارات الفلتر للعثور على رحلات أخرى.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
