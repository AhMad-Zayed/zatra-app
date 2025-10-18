import { Trip } from '@/lib/trips';
import { FaCheckCircle } from 'react-icons/fa';

type Props = { trip: Trip };

export default function TripDetails({ trip }: Props) {
  const description = trip?.tripDetails?.description ?? '';
  const includes = trip?.tripDetails?.includes ?? [];

  return (
    <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg mb-8" aria-labelledby="trip-details-title">
      <h2 id="trip-details-title" className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">
        تفاصيل الرحلة
      </h2>

      {/* وصف آمن بدون حقن HTML: يحافظ على السطور الجديدة */}
      {description.trim() ? (
        <p className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8 whitespace-pre-line">
          {description}
        </p>
      ) : (
        <p className="text-gray-600 mb-8">لم يتم إضافة وصف تفصيلي لهذه الرحلة بعد.</p>
      )}

      {/* ماذا تشمل الرحلة */}
      {includes.length > 0 ? (
        <div>
          <h3 className="font-bold text-lg text-green-700 mb-3 flex items-center gap-2">
            <FaCheckCircle aria-hidden />
            <span>ماذا تشمل الرحلة</span>
          </h3>
          <ul className="space-y-2 text-gray-600 list-disc pr-5">
            {includes.map((item, i) => (
              <li key={`${item}-${i}`}>{item}</li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-gray-600">لم يتم تحديد العناصر المشمولة في هذه الرحلة.</p>
      )}
    </section>
  );
}
