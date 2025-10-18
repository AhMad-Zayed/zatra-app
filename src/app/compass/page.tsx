import type { Metadata } from "next";
import Link from "next/link";
import { FaMapSigns } from "react-icons/fa";

export const metadata: Metadata = {
  title: "بوصلة زعترة | نصائح وإلهام للسفر",
  description:
    "دليلك لاستكشاف العالم. اكتشف نصائح السفر، قصص ملهمة، وأفضل الوجهات الداخلية والخارجية من خبراء زعترة.",
  openGraph: {
    title: "بوصلة زعترة | نصائح وإلهام للسفر",
    description:
      "من نصائح توضيب الحقائب إلى دليل استكشاف فلسطين — مقالات ملهمة يقدمها فريق زعترة للسفر.",
    url: "https://zatratravel.com/compass",
    type: "website",
  },
};

export default function CompassPage() {
  const posts = [
    {
      slug: "discover-palestine",
      title: "اكتشف كنوز فلسطين: 5 أماكن يجب زيارتها في رحلتك الداخلية",
      excerpt:
        "فلسطين غنية بالتاريخ والجمال الطبيعي. في هذا المقال، نأخذك في جولة عبر 5 أماكن ساحرة...",
    },
    {
      slug: "packing-tips",
      title: "فن توضيب الحقائب: كيف تسافر خفيفاً وذكياً؟",
      excerpt:
        "تعلم أسرار توضيب حقيبة السفر المثالية. نصائح عملية ستغير طريقة سفرك إلى الأبد...",
    },
    {
      slug: "istanbul-guide",
      title: "دليلك لأول زيارة إلى اسطنبول: ماذا تفعل وأين تأكل؟",
      excerpt:
        "اسطنبول مدينة لا تنام. إليك خطة مقترحة لتحقيق أقصى استفادة من زيارتك الأولى...",
    },
  ];

  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto">
          <FaMapSigns className="text-5xl text-indigo-500 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            بوصلة زعترة
          </h1>
          <p className="text-lg text-gray-600 mt-4 leading-relaxed">
            دليلك وإلهامك لكل ما يتعلق بالسفر. من نصائح الخبراء إلى قصص
            الرحلات، نحن هنا لنرشدك في مغامرتك القادمة.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden group transition hover:shadow-lg"
            >
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition">
                  {post.title}
                </h2>
                <p className="text-gray-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <Link
                  href={`/compass/${post.slug}`}
                  className="text-indigo-600 font-semibold mt-4 inline-block hover:underline"
                  aria-label={`اقرأ المزيد عن ${post.title}`}
                >
                  اقرأ المزيد ←
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
