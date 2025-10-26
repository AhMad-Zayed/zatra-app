// src/components/ToursGrid.tsx
"use client";

import { useState, useCallback } from "react";
import { TripCard as TripCardType, PageInfo } from "@/lib/graphql-types";
import { getToursList } from "@/lib/api";
import TripCard from "./TripCard";
import { FaSpinner } from "react-icons/fa";

type Props = {
  initialTours: TripCardType[];
  initialPageInfo: PageInfo;
};

export default function ToursGrid({ initialTours, initialPageInfo }: Props) {
  const [tours, setTours] = useState<TripCardType[]>(initialTours || []);
  const [pageInfo, setPageInfo] = useState<PageInfo>(
    initialPageInfo ?? { hasNextPage: false, endCursor: "" }
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * 🔁 دالة تحميل المزيد من الرحلات
   * تُحمّل الصفحة التالية وتُضيف النتائج إلى القائمة الحالية
   */
  const loadMore = useCallback(async () => {
    if (isLoading || !pageInfo.hasNextPage) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await getToursList({
        first: 12,
        after: pageInfo.endCursor,
      });

      if (!data?.tours?.nodes) {
        throw new Error("❌ لم يتم العثور على بيانات الرحلات من الـ API.");
      }

      // دمج النتائج الجديدة مع القديمة بدون تكرار
      setTours((prev) => {
        const combined = [...prev, ...data.tours.nodes];
        const unique = combined.filter(
          (item, i, arr) =>
            i === arr.findIndex((t) => t.databaseId === item.databaseId)
        );
        return unique;
      });

      // تحديث معلومات الصفحة التالية
      setPageInfo(data.tours.pageInfo);
    } catch (err) {
      console.error("GraphQL load error:", err);
      setError("⚠️ حدث خطأ أثناء تحميل المزيد من الرحلات. حاول مجددًا لاحقًا.");
    } finally {
      setIsLoading(false);
    }
  }, [pageInfo, isLoading]);

  return (
    <section>
      {/* 🧱 شبكة البطاقات */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        aria-live="polite"
      >
        {tours.length > 0 ? (
          tours.map((tour) => (
            <TripCard key={tour.databaseId} tour={tour} />
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            لا توجد رحلات متاحة حاليًا.
          </p>
        )}
      </div>

      {/* ⚠️ رسالة الخطأ */}
      {error && (
        <div className="text-center my-8 text-red-600" role="alert">
          <p>{error}</p>
        </div>
      )}

      {/* 🔘 زر التحميل */}
      {pageInfo.hasNextPage && (
        <div className="text-center mt-12">
          <button
            onClick={loadMore}
            disabled={isLoading}
            aria-busy={isLoading}
            className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold transition hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <FaSpinner className="animate-spin" />
                جارٍ التحميل...
              </span>
            ) : (
              "تحميل المزيد"
            )}
          </button>
        </div>
      )}
    </section>
  );
}
