import type { Metadata } from "next";
import Script from "next/script";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";

export const metadata: Metadata = {
  title: "تواصل معنا | شركة زعترة للسياحة والسفر",
  description:
    "هل لديك استفسار؟ تواصل مع فريقنا مباشرة عبر الهاتف، واتساب، أو تفضل بزيارتنا في مكتبنا.",
  openGraph: {
    title: "تواصل معنا | شركة زعترة للسياحة والسفر",
    description:
      "هل لديك استفسار؟ تواصل مع فريقنا مباشرة عبر الهاتف، واتساب، أو تفضل بزيارتنا في مكتبنا.",
    url: "https://zatratravel.com/contact",
    type: "website",
  },
};

export default function ContactPage() {
  // ✅ اجعل القيم قابلة للتعديل من env
  const phoneDisplay =
    process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "0599-123-456";
  const waPhone =
    process.env.NEXT_PUBLIC_WA_PHONE ?? "+970599123456";
  const address =
    process.env.NEXT_PUBLIC_ADDRESS ?? "شارع النهضة، رام الله، فلسطين";
  const instagram =
    process.env.NEXT_PUBLIC_INSTAGRAM ?? "zatra_tours_travel";

  // صيغة مناسبة للروابط (بدون رموز)
  const waPhoneDigits = waPhone.replace(/\D/g, "");
  const phoneDigits = phoneDisplay.replace(/\D/g, "");

  // ✅ JSON-LD لتحسين الظهور على محركات البحث
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "شركة زعترة للسياحة والسفر",
    telephone: phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "رام الله",
      addressCountry: "PS",
      streetAddress: address,
    },
    sameAs: [
      `https://instagram.com/${instagram}`,
      "https://facebook.com/zataratraviling",
    ],
    url: "https://zatratravel.com/contact",
  };

  return (
    <div className="bg-white">
      <div className="container mx-auto px-6 py-16 md:py-24">
        <div className="text-center mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            تواصل معنا
          </h1>
          <p className="text-lg text-gray-600 mt-4 leading-relaxed">
            نحن هنا لمساعدتك في التخطيط لرحلتك القادمة. لا تتردد في التواصل
            معنا لأي استفسار. فريقنا جاهز لخدمتك!
          </p>
        </div>

        <div className="mt-16 grid items-start gap-12 md:grid-cols-2">
          {/* معلومات الاتصال */}
          <section
            className="rounded-2xl border bg-gray-50 p-8"
            aria-labelledby="contact-info"
          >
            <h2
              id="contact-info"
              className="mb-6 text-2xl font-bold text-gray-800"
            >
              معلومات الاتصال
            </h2>

            <address className="not-italic space-y-6">
              <div className="flex items-center gap-4">
                <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <FaMapMarkerAlt className="text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">العنوان</h3>
                  <p className="text-gray-600">{address}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <FaWhatsapp className="text-2xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    واتساب (الأفضل للتواصل السريع)
                  </h3>
                  <a
                    href={`https://wa.me/${waPhoneDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-gray-600 hover:text-indigo-600"
                  >
                    <span dir="ltr" className="inline-block">
                      {waPhone}
                    </span>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <FaPhoneAlt className="text-xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">الهاتف</h3>
                  <a
                    href={`tel:${phoneDigits}`}
                    className="underline text-gray-600 hover:text-indigo-600"
                  >
                    <span dir="ltr" className="inline-block">
                      {phoneDisplay}
                    </span>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                  <FaInstagram className="text-2xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    تابعنا على انستغرام
                  </h3>
                  <a
                    href={`https://instagram.com/${instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-gray-600 hover:text-indigo-600"
                  >
                    @{instagram}
                  </a>
                </div>
              </div>
            </address>
          </section>

          {/* الخريطة */}
          <section className="h-[500px] overflow-hidden rounded-2xl border shadow-xl">
            <iframe
              title="موقع شركة زعترة للسياحة على الخريطة"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108347.38241031331!2d35.13834164335937!3d31.95478499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151d1e10cbcf9913%3A0x49896684ada33a60!2sRamallah!5e0!3m2!1sen!2sps!4v1729188034033!5m2!1sen!2sps"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              // ✅ في JSX الأفضل تمرير boolean بدون قيمة نصية
              allowFullScreen
            />
          </section>
        </div>
      </div>

      {/* JSON-LD */}
      <Script
        id="contact-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
