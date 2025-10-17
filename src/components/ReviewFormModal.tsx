"use client";

import { useState } from "react";
import { addMockReview } from "../lib/reviewsMock";
import { reviewsMock } from "../lib/reviewsMock";
import Stars from "./Stars";

type Props = {
  tripSlug: string;
  onClose: () => void;
  onAdded: () => void;  // tell parent to refresh list
};

export default function ReviewFormModal({ tripSlug, onClose, onAdded }: Props) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    // mock “create”
    addMockReview({ tripSlug, name: name.trim(), rating, comment: comment.trim() });
    setBusy(false);
    onAdded();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="p-5 border-b flex items-center justify-between">
          <h3 className="text-xl font-bold">أضف تقييمك</h3>
          <button onClick={onClose} className="text-2xl text-gray-400 hover:text-red-500" aria-label="إغلاق">×</button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">اسمك *</label>
            <input required value={name} onChange={(e)=>setName(e.target.value)} className="w-full p-3 rounded-lg border" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">التقييم *</label>
            <div className="flex items-center gap-3">
              <select value={rating} onChange={(e)=>setRating(Number(e.target.value))}
                      className="p-2 rounded border">
                {[5,4,3,2,1].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
              <Stars value={rating} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">تعليقك *</label>
            <textarea required value={comment} onChange={(e)=>setComment(e.target.value)}
                      className="w-full p-3 h-28 rounded-lg border"/>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg bg-gray-100">إلغاء</button>
            <button disabled={busy} className="px-5 py-2 rounded-lg bg-amber-500 text-indigo-900 font-semibold">
              {busy ? "جارٍ الإرسال…" : "إرسال"}
            </button>
          </div>
          <p className="text-xs text-gray-500">سيتم ربط هذا لاحقًا بواجهة WordPress REST ونشره “قيد المراجعة”.</p>
        </form>
      </div>
    </div>
  );
}
