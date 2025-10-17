import { reviewsMock } from "../lib/reviewsMock"; // use relative for now
import Stars from "./Stars";

export default async function ReviewsSlider() {
  const latest = [...reviewsMock]
    .sort((a,b)=> b.createdAt.localeCompare(a.createdAt))
    .slice(0,6);

  if (!latest.length) return null;

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">آراء عملائنا</h2>
        <div className="overflow-x-auto no-scrollbar">
          <div className="flex gap-6 min-w-max">
            {latest.map((r) => (
              <div key={r.id} className="w-80 flex-shrink-0 bg-gray-50 p-6 rounded-2xl shadow">
                <div className="flex items-center justify-between mb-2">
                  <strong>{r.name}</strong>
                  <Stars value={r.rating} />
                </div>
                <p className="text-sm text-gray-600 line-clamp-5">{r.comment}</p>
                <p className="text-xs text-gray-400 mt-3">
                  {new Date(r.createdAt).toLocaleDateString("ar-IL")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
