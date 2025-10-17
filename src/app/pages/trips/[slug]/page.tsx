import { notFound } from "next/navigation";
import TripCard from "@/components/TripCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TripReviews from "@/components/TripReviews"; // <- make sure path is correct

// Mock data for now (same as Home)
const trips = [
  {
    slug: "istanbul",
    title: "اسطنبول: سحر التاريخ والحداثة",
    destination: "تركيا",
    durationDays: 8,
    priceFrom: 950,
    image:
      "https://images.unsplash.com/photo-1568402132833-2852d257a06a?q=80&w=1200",
    description:
      "رحلة إلى اسطنبول تجمع بين سحر التاريخ والحداثة. سنزور آيا صوفيا، السوق المغطى، والقرن الذهبي مع تجربة طعام تركي أصيل.",
  },
  {
    slug: "petra",
    title: "مغامرة البتراء ووادي رم",
    destination: "الأردن",
    durationDays: 5,
    priceFrom: 700,
    image:
      "https://images.unsplash.com/photo-1551828014-b31c2a12a522?q=80&w=1200",
    description:
      "اكتشف روعة البتراء ووادي رم في رحلة مليئة بالمغامرة والمناظر الطبيعية الخلابة، مع إقامة في مخيم فاخر تحت النجوم.",
  },
  {
    slug: "sharm",
    title: "استرخاء على شواطئ شرم الشيخ",
    destination: "مصر",
    durationDays: 6,
    priceFrom: 680,
    image:
      "https://images.unsplash.com/photo-1574007391955-f85a18a011a6?q=80&w=1200",
    description:
      "استمتع بأيام من الراحة والهدوء على شواطئ شرم الشيخ الساحرة مع أنشطة الغوص والرحلات البحرية المذهلة.",
  },
];

export default function TripPage({ params }: { params: { slug: string } }) {
  // ✅ This line selects the single trip based on the route param
  const trip = trips.find((t) => t.slug === params.slug);
  if (!trip) return notFound();

  return (
    <>
      <Header />

      {/* Hero */}
      <section
        className="relative text-white h-[60vh] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${trip.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 px-4">
          <h1 className="text-5xl font-extrabold mb-4">{trip.title}</h1>
          <p className="text-lg text-gray-100 max-w-2xl mx-auto">
            {trip.description}
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="container mx-auto px-6 py-16">
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            تفاصيل الرحلة
          </h2>

          <ul className="space-y-3 text-gray-700">
            <li>
              <strong>الوجهة:</strong> {trip.destination}
            </li>
            <li>
              <strong>المدة:</strong> {trip.durationDays} أيام
            </li>
            <li>
              <strong>السعر:</strong> ₪{trip.priceFrom}
            </li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#book"
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              احجز الآن
            </a>
            <a
              href="#reviews"
              className="bg-amber-500 text-indigo-900 px-8 py-3 rounded-lg font-semibold hover:bg-amber-400 transition"
            >
              أضف تقييمك
            </a>
          </div>
        </div>
      </section>

      {/* Related trips */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            رحلات مشابهة
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips
              .filter((t) => t.slug !== trip.slug)
              .map((t) => (
                <TripCard key={t.slug} trip={t} />
              ))}
          </div>
        </div>
      </section>

      {/* ✅ Trip Reviews (mock UI) */}
      <TripReviews tripSlug={trip.slug} tripTitle={trip.title} />

      <Footer />
    </>
  );
}
