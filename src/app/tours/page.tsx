// src/app/tours/page.tsx
import { getToursList } from "@/lib/api";
import ToursGrid from "@/components/ToursGrid";
import { FaExclamationTriangle, FaPlaneSlash } from "react-icons/fa";
import type { Metadata } from "next";

// ✅ SEO Metadata
export const metadata: Metadata = {
  title: "جميع الرحلات | زعترة للسياحة",
  description: "اكتشف جميع رحلاتنا القادمة والمصممة بعناية لتناسبك.",
  alternates: { canonical: "/tours" },
};

// ✅ هذه الصفحة هي Server Component
// تفعّل إعادة توليد الصفحات كل 10 دقائق (ISR)
export const revalidate = 600;

export default async function ToursPage() {
  try {
    // 🔹 1. جلب أول 12 رحلة من GraphQL API
    const data = await getToursList({ first: 12 });
    const { nodes: tours, pageInfo } = data.tours;

    // 🔹 2. في حال لا توجد نتائج
    if (!tours || tours.length === 0) {
      return (
        <section className="container mx-auto px-6 py-24 text-center">
          <FaPlaneSlash className="text-7xl text-gray-300 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-2">لا توجد رحلات متاحة</h1>
          <p className="text-lg text-gray-600">
            لا تتوفر أي رحلات في الوقت الحالي. يرجى التحقق مرة أخرى قريباً.
          </p>
        </section>
      );
    }

    // 🔹 3. العرض الرئيسي للصفحة
    return (
      <main className="bg-gray-100 py-16 md:py-24">
        <div className="container mx-auto px-6">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              جميع رحلاتنا
            </h1>
            <p className="text-lg text-gray-600 mt-4">
              تصفح أحدث العروض والرحلات المصممة لصنع أجمل ذكرياتك.
            </p>
          </header>

          {/* ✅ تمرير البيانات الأولية إلى مكوّن العميل */}
          <ToursGrid initialTours={tours} initialPageInfo={pageInfo} />
        </div>
      </main>
    );
  } catch (error) {
    console.error("❌ Tours fetch error:", error);

    // 🔹 4. في حال فشل الاتصال أو الاستعلام
    return (
      <section className="container mx-auto px-6 py-24 text-center text-red-700">
        <FaExclamationTriangle className="text-7xl text-red-300 mx-auto mb-6" />
        <h1 className="text-3xl font-bold mb-2">حدث خطأ</h1>
        <p className="text-lg">
          لم نتمكن من جلب الرحلات. يرجى المحاولة مرة أخرى لاحقًا.
        </p>
      </section>
    );
  }
}
