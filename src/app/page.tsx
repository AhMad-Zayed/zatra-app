import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TripCard from "@/components/TripCard";
import ReviewsSlider from "@/components/ReviewsSlider";

// ...
      {/* Reviews */}
      <ReviewsSlider />
// ...


const trips = [
  {
    title: "اسطنبول: سحر التاريخ والحداثة",
    destination: "تركيا",
    durationDays: 8,
    priceFrom: 950,
    image: "https://images.unsplash.com/photo-1568402132833-2852d257a06a?q=80&w=1200",
  },
  {
    title: "مغامرة البتراء ووادي رم",
    destination: "الأردن",
    durationDays: 5,
    priceFrom: 700,
    image: "https://images.unsplash.com/photo-1551828014-b31c2a12a522?q=80&w=1200",
  },
  {
    title: "استرخاء على شواطئ شرم الشيخ",
    destination: "مصر",
    durationDays: 6,
    priceFrom: 680,
    image: "https://images.unsplash.com/photo-1574007391955-f85a18a011a6?q=80&w=1200",
  },
];

export default function HomePage() {
  return (
    <>
      <Header />

      {/* Hero */}
      <section id="hero" className="relative text-white h-[70vh] flex items-center justify-center text-center">
        <img
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2070"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">اكتشف العالم، اصنع ذكريات لا تُنسى</h1>
          <p className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto">
            نصمم لك تجارب سفر فريدة — مع رحلات داخلية وخارجية.
          </p>
          <a href="#trips" className="bg-amber-500 text-indigo-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-amber-400 transition">
            تصفّح الرحلات
          </a>
        </div>
      </section>

      {/* Trips */}
      <section id="trips" className="py-16 md:py-24 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">رحلاتنا المميزة</h2>
            <p className="text-lg text-gray-600 mt-2">تم تصميمها بعناية لتناسب كل الأذواق</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips.map((t) => (
              <TripCard key={t.title} trip={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews placeholder */}
      <section id="reviews" className="py-20 bg-white text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6">آراء المسافرين</h2>
        <p className="text-gray-500">سيظهر هنا شريط تقييمات المسافرين قريبًا...</p>
      </section>

      <Footer />
    </>
  );
}
