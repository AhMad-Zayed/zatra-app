// src/components/ItineraryTimeline.tsx
"use client";

import { ItineraryDay } from "@/lib/graphql-types";
import { FaMapPin } from "react-icons/fa";

type Props = {
  itinerary: ItineraryDay[];
};

/**
 * ✅ مكوّن لعرض مخطط الرحلة اليومي (Itinerary)
 * - يدعم الاتجاه RTL تلقائيًا
 * - يعرض عدد الأيام مع تسلسل جميل
 * - يتعامل مع الحالة الفارغة
 */
export default function ItineraryTimeline({ itinerary }: Props) {
  // 🟢 حالة عدم وجود بيانات
  if (!itinerary || itinerary.length === 0) {
    return (
      <div className="p-6 bg-gray-50 rounded-lg text-center text-gray-600">
        <p>لم يتم تحديد خط سير الرحلة بعد.</p>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="relative border-r-4 border-indigo-200 pr-10 space-y-8"
    >
      {itinerary.map((day, index) => (
        <div key={index} className="relative">
          {/* 🔵 نقطة اليوم */}
          <div className="absolute -right-[3.1rem] top-1 w-10 h-10 bg-indigo-500 rounded-full text-white flex items-center justify-center font-bold shadow-lg ring-8 ring-white">
            {index + 1}
          </div>

          <div className="pl-4">
            <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
              <FaMapPin className="text-indigo-500" />
              {day.day_title || `اليوم ${index + 1}`}
            </h4>

            {/* 🟣 وصف اليوم */}
            {day.day_desc ? (
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {day.day_desc}
              </p>
            ) : (
              <p className="text-gray-400 italic">لا يوجد وصف متاح لهذا اليوم.</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
