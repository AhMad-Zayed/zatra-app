// app/components/ReviewsSlider.tsx (Server Component افتراضيًا)
import Script from "next/script";
import { reviewsMock } from "@/lib/reviews";
import Stars from "./Stars";

export default function ReviewsSlider() {
  const latestReviews = [...reviewsMock]
    .filter(Boolean)
    .sort((a, b) => {
      const ta = Date.parse(a.createdAt);
      const tb = Date.parse(b.createdAt);
      return (isNaN(tb) ? 0 : tb) - (isNaN(ta) ? 0 : ta);
    })
    .slice(0, 6);

  if (!latestReviews.length) return null;

  // JSON-LD individual reviews (مختصر)
  const jsonLd = latestReviews.map((r) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    reviewBody: r.comment,
    reviewRating: {
      "@type": "Rating",
      ratingValue: r.rating,
      bestRating: 5,
      worstRating: 1,
    },
    author: { "@type": "Person", name: r.name },
    datePublished: new Date(r.createdAt).toISOString(),
    // اختياري: ربط برحلة محددة لو عندك slug
    // itemReviewed: { "@type": "Product", name: r.tripTitle, url: `https://zatratravel.com/trips/${r.tripSlug}` }
  }));

  return (
    <section className="py-16 bg-white overflow-hidden" aria-labelledby="reviews-title">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <h2 id="reviews-title" className="text-3xl md:text-4xl font-extrabold text-gray-900">
            ماذا يقول عنا عملاؤنا؟
          </h2>
          <p className="text-lg text-gray-600 mt-2">آراء حقيقية من مسافرين استمتعوا برحلاتهم معنا</p>
        </div>

        {/* سلايدر بعرض أفقي مع Scroll Snap */}
        <div className="relative">
          <div
            className="overflow-x-auto pb-4 -mb-4"
            dir="rtl"
            aria-label="شريط تقييمات العملاء"
          >
            <ul
              className="flex gap-6 min-w-max snap-x snap-mandatory pr-1"
              role="list"
            >
              {latestReviews.map((review) => (
                <li
                  key={review.id}
                  className="w-80 flex-shrink-0 snap-start"
                >
                  <article
                    className="h-full rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm"
                    aria-label={`تقييم من ${review.name}`}
                  >
                    <header className="mb-3 flex items-center justify-between">
                      <strong className="font-bold text-gray-800">{review.name}</strong>
                      <Stars value={review.rating} ariaLabel={`${review.rating} من 5`} />
                    </header>

                    <blockquote className="text-sm text-gray-700 leading-relaxed">
                      <p className="line-clamp-4">“{review.comment}”</p>
                    </blockquote>

                    <footer className="mt-4 text-xs text-gray-400">
                      {new Date(review.createdAt).toLocaleDateString("ar-EG", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </footer>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* SEO: JSON-LD Reviews */}
      <Script
        id="jsonld-reviews"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
