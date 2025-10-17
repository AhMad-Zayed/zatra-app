"use client";

import { useMemo, useState } from "react";
import { reviewsMock } from "../lib/reviewsMock";
import Stars from "./Stars";
import ReviewFormModal from "./ReviewFormModal";

export default function TripReviews({ tripSlug, tripTitle }: { tripSlug: string; tripTitle: string }) {
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0);

  const tripReviews = useMemo(
    () => reviewsMock.filter(r => r.tripSlug === tripSlug).sort((a,b)=> b.createdAt.localeCompare(a.createdAt)),
    [tripSlug, bump]
  );

  return (
    <section id="reviews" className="container mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">آراء المسافرين</h2>
        <button onClick={()=>setOpen(true)} className="bg-amber-500 text-indigo-900 px-5 py-2 rounded-lg font-semibold">
          أضف تقييمك
        </button>
      </div>

      {tripReviews.length === 0 ? (
        <p className="text-gray-500">لا توجد تقييمات بعد — كن أول من يقيّم {tripTitle}.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {tripReviews.map(r => (
            <div key={r.id} className="bg-white p-5 rounded-xl shadow">
              <div className="flex items-center justify-between">
                <strong>{r.name}</strong>
                <Stars value={r.rating} />
              </div>
              <p className="text-sm text-gray-600 mt-2 leading-7">{r.comment}</p>
              <p className="text-xs text-gray-400 mt-3">{new Date(r.createdAt).toLocaleDateString("ar-IL")}</p>
            </div>
          ))}
        </div>
      )}

      {open && (
        <ReviewFormModal
          tripSlug={tripSlug}
          onClose={()=>setOpen(false)}
          onAdded={()=>setBump(x => x+1)}
        />
      )}
    </section>
  );
}
