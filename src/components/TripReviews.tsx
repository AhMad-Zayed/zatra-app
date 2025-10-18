"use client";

import { useMemo, useState } from "react";
import { reviewsMock } from "@/lib/reviews";
import Stars from "./Stars";
import ReviewFormModal from "./ReviewFormModal";

export default function TripReviews({
  tripSlug,
  tripTitle,
}: {
  tripSlug: string;
  tripTitle: string;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [version, setVersion] = useState(0);

  // جلب التقييمات الخاصة بهذه الرحلة
  const tripReviews = useMemo(() => {
    return reviewsMock
      .filter((r) => r.tripSlug === tripSlug)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tripSlug, version]);

  const handleReviewAdded = () => setVersion((v) => v + 1);

  return (
    <section
      id="reviews"
      className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg mb-8 transition"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-900">
          آراء المسافرين
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-amber-500 text-indigo-900 px-5 py-2 rounded-lg font-semibold hover:bg-amber-400 transition"
        >
          <i className="fas fa-plus ml-2"></i> أضف تقييمك
        </button>
      </div>

      {/* Reviews list */}
      {tripReviews.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>لا توجد تقييمات بعد لرحلة “{tripTitle}”.</p>
          <p className="mt-1">
            كن أول من يشاركنا رأيه ويُلهم الآخرين بخبرتك!
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {tripReviews.map((review) => (
            <div
              key={review.id}
              className="bg-gray-50 p-5 rounded-xl border border-gray-200 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between mb-2">
                <strong className="font-bold text-gray-800">
                  {review.name || "مستخدم مجهول"}
                </strong>
                <Stars value={review.rating || 5} />
              </div>
              <p className="text-sm text-gray-600 mt-2 leading-7">
                {review.comment || "لم يتم كتابة تعليق."}
              </p>
              <p className="text-xs text-gray-400 mt-3">
                {review.createdAt
                  ? new Date(review.createdAt).toLocaleDateString("ar-EG", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "تاريخ غير محدد"}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Review Modal */}
      {isModalOpen && (
        <div className="animate-fadeIn">
          <ReviewFormModal
            tripSlug={tripSlug}
            onClose={() => setIsModalOpen(false)}
            onReviewAdded={handleReviewAdded}
          />
        </div>
      )}
    </section>
  );
}
