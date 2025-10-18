import Image from "next/image";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "من نحن | شركة زعترة للسياحة والسفر",
  description:
    "تعرف على قصة شغفنا بالسفر، رؤيتنا في صناعة الذكريات التي لا تُنسى، ومهمتنا في تقديم تجارب سفر استثنائية.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "من نحن | شركة زعترة للسياحة والسفر",
    description:
      "تعرف على قصة شغفنا بالسفر، رؤيتنا في صناعة الذكريات التي لا تُنسى، ومهمتنا في تقديم تجارب سفر استثنائية.",
    type: "website",
    url: "https://zatratravel.com/about",
  },
};

export default function AboutPage() {
  // JSON-LD بسيط لـ Organization (اختياري لكنه مفيد للـ SEO)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "شركة زعترة للسياحة والسفر",
    url: "https://zatratravel.com",
    sameAs: [
      "https://facebook.com/zataratraviling",
      "https://instagram.com/zatra_tours_travel",
    ],
    description:
      "شركة سياحة وسفر تقدم تجارب سفر استثنائية وعروضًا مصممة بعناية للأفراد والعائلات والمجموعات.",
  };

  return (
    <>
      {/* Hero */}
      <section
        className="relative h-[50vh] min-h-[350px] flex items-center justify-center text-center text-white"
        aria-labelledby="about-title"
      >
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
          alt="فريق عمل شركة زعترة للسياحة والسفر خلال اجتماع"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        <div className="relative z-10 container mx-auto px-6">
          <h2 className="text-lg font-semibold text-amber-400">قصتنا</h2>
          <h1
            id="about-title"
            className="mt-2 text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-lg"
          >
            شغفنا هو صناعة رحلتك التي لا تُنسى
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="mission-vision">
        <div className="container mx-auto px-6">
          <div className="grid items-center gap-12 md:grid-cols-2">
            {/* نص */}
            <div className="max-w-none text-gray-700 leading-8">
              <h2 id="mission-vision" className="mb-4 text-3xl font-bold text-gray-900">
                مهمتنا ورؤيتنا
              </h2>
              <p className="mb-4">
                في زعترة للسياحة، نؤمن بأن السفر هو أكثر من مجرد زيارة أماكن جديدة؛ إنه
                تجربة تثري الروح وتوسع الآفاق. تأسست شركتنا على يد مجموعة من عشاق السفر
                الذين أرادوا مشاركة شغفهم مع العالم، وتقديم تجارب سفر أصيلة وموثوقة.
              </p>
              <p className="mb-4">
                مهمتنا هي تصميم رحلات استثنائية تتجاوز توقعاتك، مع التركيز على أدق
                التفاصيل لضمان راحتك وسلامتك وسعادتك. نسعى لنكون الخيار الأول للمسافرين
                الباحثين عن مغامرات لا تُنسى، سواء كانوا أفراداً، عائلات، أو مجموعات.
              </p>
              <ul className="mt-4 space-y-2 pr-5 list-disc">
                <li>برامج مصممة بعناية لتناسب جميع الأذواق والميزانيات.</li>
                <li>فريق عمل متخصص وخبير لتقديم الدعم الكامل.</li>
                <li>أسعار شفافة وتنافسية لضمان أفضل قيمة.</li>
              </ul>
            </div>

            {/* خريطة جوجل */}
            <div className="h-96 overflow-hidden rounded-2xl border border-gray-200 shadow-xl">
              <iframe
                title="موقع شركة زعترة للسياحة على الخريطة"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108347.38241031331!2d35.13834164335937!3d31.95478499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151d1e10cbcf9913%3A0x49896684ada33a60!2sRamallah!5e0!3m2!1sen!2sps!4v1729188034033!5m2!1sen!2sps"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* JSON-LD */}
      <Script
        id="jsonld-organization"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
