// src/components/DeparturesTable.tsx
import { Departure } from "@/lib/graphql-types";
import { formatCurrency, formatDate } from "@/lib/utils";

type Props = {
  departures: Departure[];
  basePrice: number | null | undefined;
  currency: string | null | undefined;
};

// لون الحالة
const getStatusClasses = (status?: string) => {
  switch (status) {
    case "available":
      return "bg-green-100 text-green-800";
    case "few_seats":
      return "bg-amber-100 text-amber-800";
    case "sold_out":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// نص الحالة
const getStatusText = (status?: string) => {
  switch (status) {
    case "available":
      return "متاح";
    case "few_seats":
      return "مقاعد محدودة";
    case "sold_out":
      return "مكتمل";
    default:
      return status || "غير محدد";
  }
};

export default function DeparturesTable({
  departures,
  basePrice,
  currency,
}: Props) {
  // حالة فارغة
  if (!departures || departures.length === 0) {
    return (
      <div className="p-6 bg-gray-50 rounded-lg text-center text-gray-600">
        <p>لم يتم تحديد تواريخ انطلاق لهذه الرحلة بعد.</p>
      </div>
    );
  }

  // رتب بالتاريخ (تصاعدي)
  const sorted = [...departures].sort((a, b) => {
    const da = Date.parse(a.date ?? "");
    const db = Date.parse(b.date ?? "");
    // لو التاريخ غير صالح، خلّيه بالنهاية
    if (isNaN(da) && isNaN(db)) return 0;
    if (isNaN(da)) return 1;
    if (isNaN(db)) return -1;
    return da - db;
  });

  return (
    <div dir="rtl" className="overflow-x-auto rounded-lg border">
      <table className="min-w-full bg-white text-right">
        {/* وصف مخفي لقارئات الشاشة */}
        <caption className="sr-only">
          جدول مواعيد الانطلاق والأسعار والمقاعد المتاحة
        </caption>

        <thead className="bg-gray-100">
          <tr>
            <th scope="col" className="p-4 font-bold text-gray-700">
              تاريخ الانطلاق
            </th>
            <th scope="col" className="p-4 font-bold text-gray-700">
              السعر للشخص
            </th>
            <th scope="col" className="p-4 font-bold text-gray-700">
              المقاعد المتاحة
            </th>
            <th scope="col" className="p-4 font-bold text-gray-700">
              الحالة
            </th>
          </tr>
        </thead>

        <tbody>
          {sorted.map((dep, index) => {
            // IMPORTANT: استخدم ?? للحفاظ على 0 كسعر صالح
            const price = dep.price_override ?? basePrice;

            return (
              <tr
                key={`${dep.date}-${index}`}
                className="border-b last:border-b-0 hover:bg-gray-50"
              >
                <td className="p-4 whitespace-nowrap font-medium">
                  {formatDate(dep.date)}
                </td>

                <td className="p-4 whitespace-nowrap font-bold text-indigo-600">
                  {formatCurrency(price, currency)}
                </td>

                <td className="p-4 whitespace-nowrap">
                  {dep.seats_available != null
                    ? `${dep.seats_available} مقعد`
                    : "غير محدد"}
                </td>

                <td className="p-4 whitespace-nowrap">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusClasses(
                      dep.status
                    )}`}
                    title={getStatusText(dep.status)}
                  >
                    {getStatusText(dep.status)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
