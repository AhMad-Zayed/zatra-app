"use client";

import { useMemo, useState, useCallback } from "react";
import { Trip } from "@/lib/trips";
import TripCard from "./TripCard";
import TripFilter from "./TripFilter";

// ✅ تعريف نوع القيم القادمة من TripFilter
type FilterValues = {
  search: string;
  destination: string;
  type: string;
  maxPrice: number;
};

export default function FilteredTripList({ trips }: { trips: Trip[] }) {
  const baseTrips = useMemo<Trip[]>(() => (Array.isArray(trips) ? trips : []), [trips]);
  const [filteredTrips, setFilteredTrips] = useState<Trip[]>(baseTrips);

  // ✅ تصفية الرحلات بناءً على الفلاتر
  const handleFilterChange = useCallback(
    (filters: FilterValues) => {
      const searchTerm = (filters.search || "").trim().toLowerCase();
      const destFilter = (filters.destination || "all").toLowerCase();
      const typeFilter = (filters.type || "all").toLowerCase();
      const maxPrice =
        Number.isFinite(filters.maxPrice) && filters.maxPrice > 0
          ? filters.maxPrice
          : Number.MAX_SAFE_INTEGER;

      const next = baseTrips.filter((trip) => {
        // نحول القيم لنصوص آمنة قبل استخدام toLowerCase()
        const title = String(trip.title || "").toLowerCase();
        const destination = String(trip.tripDetails?.destination || "").toLowerCase();
        const priceFrom = Number(trip.tripDetails?.priceFrom || Number.MAX_SAFE_INTEGER);

        const tripTypeValue = trip.tripDetails?.tripType;

        // التعامل مع نوع الرحلة سواء كان string أو array
        const typeMatches =
          typeFilter === "all" ||
          (Array.isArray(tripTypeValue)
            ? tripTypeValue.map((t) => String(t).toLowerCase()).includes(typeFilter)
            : String(tripTypeValue || "").toLowerCase() === typeFilter);

        const matchesSearch =
          !searchTerm ||
          title.includes(searchTerm) ||
          destination.includes(searchTerm);

        const destMatches = destFilter === "all" || destination === destFilter;
        const priceMatches = priceFrom <= maxPrice;

        return matchesSearch && destMatches && typeMatches && priceMatches;
      });

      setFilteredTrips(next);
    },
    [baseTrips]
  );

  if (baseTrips.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10 bg-white rounded-lg shadow-sm">
        <i className="fas fa-plane-slash text-5xl text-gray-300 mb-3" />
        <p>لا توجد رحلات متاحة حالياً.</p>
      </div>
    );
  }

  return (
    <>
      <TripFilter trips={baseTrips} onFilterChange={handleFilterChange} />

      {filteredTrips.length > 0 ? (
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
          aria-live="polite"
        >
          {filteredTrips.map((trip) => (
            <TripCard key={trip.slug} trip={trip} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 mt-12 bg-white rounded-lg shadow-sm">
          <i className="fas fa-search-minus text-6xl text-gray-300 mb-4" />
          <h3 className="text-2xl font-bold text-gray-700">
            لا توجد نتائج تطابق بحثك
          </h3>
          <p className="text-gray-500 mt-2">
            جرّب تغيير خيارات الفلتر للعثور على رحلات أخرى.
          </p>
        </div>
      )}
    </>
  );
}
