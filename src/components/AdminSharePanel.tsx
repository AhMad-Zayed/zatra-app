"use client";

import { useCallback, useEffect, useState } from "react";
import { Trip } from "@/lib/trips";

export default function AdminSharePanel({ trip }: { trip: Trip }) {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [pageUrl, setPageUrl] = useState("");

  // 🔹 تعيين رابط الصفحة مرة واحدة بعد التحميل
  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
  }, []);

  // 🔹 مشاركة على فيسبوك
  const shareToFacebook = useCallback(() => {
    const text = encodeURIComponent(`${trip.title} - سافر معنا الآن!`);
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      pageUrl
    )}&quote=${text}`;
    window.open(url, "_blank", "width=600,height=400");
  }, [trip.title, pageUrl]);

  // 🔹 تجهيز منشور إنستغرام
  const prepareForInstagram = useCallback(() => {
    const textToCopy = `✨ رحلة جديدة ومميزة من زعترة للسياحة! ✨\n\n✈️ ${trip.title}\n📍 الوجهة: ${trip.tripDetails.destination}\n📅 المدة: ${trip.tripDetails.durationDays} أيام\n💰 تبدأ من: ₪${trip.tripDetails.priceFrom}\n\n📲 لمعرفة كافة التفاصيل وحجز مقعدك، اضغط على الرابط في البايو!\n\n#زعترة_للسياحة #سفر #رحلات #فلسطين #${trip.tripDetails.destination.replace(
      /\s+/g,
      ""
    )}`;

    if (!navigator.clipboard) {
      alert("المتصفح لا يدعم النسخ التلقائي. انسخ يدويًا 👇");
      console.log(textToCopy);
      return;
    }

    navigator.clipboard
      .writeText(textToCopy)
      .then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      })
      .catch(() => {
        alert("حدث خطأ أثناء النسخ. يرجى المحاولة يدويًا.");
      });
  }, [trip]);

  // 🔹 في حالة اللوحة مغلقة
  if (!isPanelOpen) {
    return (
      <div className="text-center my-4">
        <button
          onClick={() => setIsPanelOpen(true)}
          className="text-sm text-gray-500 hover:text-indigo-600 underline transition"
        >
          فتح لوحة المشاركة (للمسؤول)
        </button>
      </div>
    );
  }

  // 🔹 اللوحة المفتوحة
  return (
    <div className="bg-indigo-50 border-2 border-dashed border-indigo-200 rounded-2xl p-6 my-8 shadow-sm animate-fadeIn">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-indigo-800 flex items-center gap-2">
          <i className="fas fa-share-alt"></i>
          لوحة المشاركة (للمسؤول)
        </h3>
        <button
          onClick={() => setIsPanelOpen(false)}
          className="text-xl text-gray-400 hover:text-red-500 transition"
          aria-label="إغلاق اللوحة"
        >
          &times;
        </button>
      </div>

      <div className="space-y-3">
        {/* Facebook */}
        <button
          onClick={shareToFacebook}
          className="w-full flex items-center justify-center gap-3 p-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition font-semibold"
        >
          <i className="fab fa-facebook-f"></i>
          <span>نشر على فيسبوك</span>
        </button>

        {/* Instagram */}
        <button
          onClick={prepareForInstagram}
          className="w-full flex items-center justify-center gap-3 p-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90 transition font-semibold relative"
        >
          <i className="fab fa-instagram"></i>
          <span>{copySuccess ? "✅ تم النسخ!" : "تجهيز منشور إنستغرام"}</span>

          {copySuccess && (
            <span className="absolute top-0 right-0 mt-[-10px] mr-[-10px] bg-green-500 text-white text-xs px-2 py-1 rounded-full animate-bounce">
              تم!
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
