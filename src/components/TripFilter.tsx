"use client";

import { useState, useMemo, useEffect } from "react";
import { Trip } from "@/lib/trips";
import { FaSearch } from "react-icons/fa";

// 👇 الأفضل توحيد هذا النوع واستعماله في الأب أيضًا
export type FilterValues = {
  search: string;
  destination: string;
  type: string;
  maxPrice: number;
};

type Props = {
  trips: Trip[];
  onFilterChange: (filters: FilterValues) => void;
};

const arFmt = new Intl.NumberFormat("EG");

export default function TripFilter({ trips, onFilterChange }: Props) {
  // --- مصادر الخيارات ---
  const destinations = useMemo(
    () => [...new Set(trips.map((t) => t.tripDetails.destination))].sort(),
    [trips]
  );

  const types = useMemo(
    () => [...new Set(trips.flatMap((t) => t.tripDetails.tripType ?? []))].sort(),
    [trips]
  );

  // --- حدود الأسعار ---
  const computedMaxPrice = useMemo(() => {
    const max = Math.max(...trips.map((t) => t.tripDetails.priceFrom), 3000);
    return Math.ceil(max / 100) * 100; // تقريـب لأقرب 100
  }, [trips]);

  const computedMinPrice = useMemo(() => {
    const min = Math.min(...trips.map((t) => t.tripDetails.priceFrom), 500);
    return Math.floor(min / 100) * 100; // تقريـب لأقرب 100
  }, [trips]);

  // --- حالات الفلتر ---
  const [search, setSearch] = useState("");
  const [destination, setDestination] = useState<"all" | string>("all");
  const [type, setType] = useState<"all" | string>("all");
  const [price, setPrice] = useState(computedMaxPrice);

  // مزامنة السعر إذا تغيّر الماكس (مع فرض التقييد ضمن الحدود)
  useEffect(() => {
    setPrice((p) => Math.min(Math.max(p, computedMinPrice), computedMaxPrice));
  }, [computedMaxPrice, computedMinPrice]);

  // ديباونس لإرسال الفلاتر للأب
  useEffect(() => {
    const id = setTimeout(() => {
      onFilterChange({
        search,
        destination,
        type,
        maxPrice: price,
      });
    }, 300);
    return () => clearTimeout(id);
  }, [search, destination, type, price, onFilterChange]);

  return (
    <div className="relative z-10 bg-white p-6 rounded-xl shadow-lg">
      <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* بحث نصي */}
        <div className="lg:col-span-1">
          <label htmlFor="filter-search" className="mb-2 block font-semibold text-gray-700">
            بحث
          </label>
          <div className="relative">
            <input
              id="filter-search"
              type="text"
              dir="auto"
              placeholder="ابحث عن وجهة أو اسم رحلة..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              aria-label="حقل البحث عن الرحلات"
              autoComplete="off"
            />
            <FaSearch
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              aria-hidden
            />
          </div>
        </div>

        {/* الوجهة */}
        <div>
          <label htmlFor="filter-destination" className="mb-2 block font-semibold text-gray-700">
            الوجهة
          </label>
          <select
            id="filter-destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            aria-label="اختيار الوجهة"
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
          <label htmlFor="filter-type" className="mb-2 block font-semibold text-gray-700">
            نوع الرحلة
          </label>
          <select
            id="filter-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            aria-label="اختيار نوع الرحلة"
          >
            <option value="all">جميع الأنواع</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* السعر الأقصى */}
        <div>
          <label htmlFor="filter-price" className="mb-2 block font-semibold text-gray-700">
            السعر الأقصى:{" "}
            <span className="font-bold text-indigo-600">
              ₪{arFmt.format(price)}
            </span>
          </label>
          <input
            id="filter-price"
            type="range"
            min={computedMinPrice}
            max={computedMaxPrice}
            step={100}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200"
            aria-valuemin={computedMinPrice}
            aria-valuemax={computedMaxPrice}
            aria-valuenow={price}
            aria-label="تحديد حد السعر الأقصى"
          />
        </div>
      </div>
    </div>
  );
}
