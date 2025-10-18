"use client";

import { useState, useMemo, useEffect } from "react";
import { Trip } from "@/lib/trips";

type Props = {
  trips: Trip[];
  onFilterChange: (filters: {
    search: string;
    destination: string;
    type: string;
    maxPrice: number;
  }) => void;
};

export default function TripFilter({ trips, onFilterChange }: Props) {
  const [search, setSearch] = useState("");
  const [destination, setDestination] = useState("all");
  const [type, setType] = useState("all");
  const [price, setPrice] = useState(0);

  const maxPrice = useMemo(
    () => Math.max(...trips.map((t) => t.tripDetails.priceFrom), 0),
    [trips]
  );

  const destinations = useMemo(
    () => [...new Set(trips.map((t) => t.tripDetails.destination))],
    [trips]
  );

  const types = useMemo(
    () =>
      [
        ...new Set(
          trips.flatMap((t) =>
            Array.isArray(t.tripDetails.tripType)
              ? t.tripDetails.tripType
              : [t.tripDetails.tripType]
          )
        ),
      ].filter(Boolean),
    [trips]
  );

  useEffect(() => {
    setPrice(maxPrice);
  }, [maxPrice]);

  useEffect(() => {
    onFilterChange({ search, destination, type, maxPrice: price });
  }, [search, destination, type, price, onFilterChange]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg sticky top-24 z-40">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
        {/* البحث النصي */}
        <div>
          <label className="font-semibold text-gray-700 block mb-2">
            البحث
          </label>
          <input
            type="text"
            placeholder="ابحث عن وجهة أو اسم رحلة..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        {/* الوجهة */}
        <div>
          <label className="font-semibold text-gray-700 block mb-2">الوجهة</label>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            <option value="all">كل الوجهات</option>
            {destinations.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* نوع الرحلة */}
        <div>
          <label className="font-semibold text-gray-700 block mb-2">
            نوع الرحلة
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            <option value="all">جميع الأنواع</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* السعر */}
        <div>
          <label className="font-semibold text-gray-700 block mb-2">
            السعر الأقصى:{" "}
            <span className="font-bold text-indigo-600">
              ₪{price.toLocaleString()}
            </span>
          </label>
          <input
            type="range"
            min="500"
            max={maxPrice}
            step="100"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
