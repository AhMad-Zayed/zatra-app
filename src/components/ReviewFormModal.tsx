"use client";

import { useState } from "react";
import { addMockReview } from "@/lib/reviews"; // سنتأكد أنه مضاف فعلاً بعد قليل
import Stars from "./Stars";

type Props = {
  tripSlug: string;
  onClose: () => void;
  onReviewAdded: () => void;
};

export default function ReviewFormModal({
  tripSlug,
  onClose,
  onReviewAdded,
}: Props) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    setIsSubmitting(true);

    try {
      // محاكاة حفظ التقييم (يمكن لاحقًا استبدالها بـ fetch("/api/review", {...}))
      await new Promise((resolve) => setTimeout(resolve, 400));

      addMockReview({
        tripSlug,
        name: name.trim(),
        rating: Math.max(1, rating),
        comment: comment.trim(),
      });

      onReviewAdded(); // لتحديث القائمة
      onClose(); // لإغلاق المودال
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* رأس المودال */}
        <div className="p-5 border-b flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-800">أضف تقييمك</h3>
          <button
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-red-500"
            aria-label="إغلاق"
          >
            &times;
          </button>
        </div>

        {/* النموذج */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* الاسم */}
          <div>
            <label className="block text-sm font-medium mb-1">اسمك *</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              placeholder="مثال: أحمد صالح"
            />
          </div>

          {/* التقييم */}
          <div>
            <label className="block text-sm font-medium mb-1">
              التقييم *
            </label>
            <div className="flex flex-row-reverse justify-end items-center gap-1 text-2xl text-gray-300">
              {[5, 4, 3, 2, 1].map((star) => (
                <i
                  key={star}
                  className={`cursor-pointer transition ${
                    rating >= star
                      ? "fas fa-star text-amber-400"
                      : "far fa-star"
                  }`}
                  onClick={() => setRating(star)}
                />
              ))}
            </div>
          </div>

          {/* التعليق */}
          <div>
            <label className="block text-sm font-medium mb-1">
              تعليقك *
            </label>
            <textarea
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full p-3 h-28 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              placeholder="شاركنا رأيك حول الرحلة..."
            />
          </div>

          {/* الأزرار */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition disabled:bg-indigo-300 disabled:cursor-wait"
            >
              {isSubmitting ? "جارٍ الإرسال..." : "إرسال التقييم"}
            </button>
          </div>

          <p className="text-xs text-gray-500 text-center pt-2">
            سيتم حفظ تقييمك مؤقتاً — في النسخة النهائية سيتم إرساله للمراجعة
            عبر النظام.
          </p>
        </form>
      </div>
    </div>
  );
}
