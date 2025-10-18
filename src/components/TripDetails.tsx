import { Trip } from '@/lib/trips';

export default function TripDetails({ trip }: { trip: Trip }) {
  const details = trip.tripDetails;

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg mb-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">
        تفاصيل الرحلة
      </h2>

      {/* وصف الرحلة */}
      {details.descriptionHtml ? (
        <div
          className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8"
          dangerouslySetInnerHTML={{ __html: details.descriptionHtml }}
        />
      ) : (
        <p className="text-gray-600 mb-8">لم يتم إضافة وصف تفصيلي لهذه الرحلة بعد.</p>
      )}

      {/* يشمل / لا يشمل */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* يشمل */}
        {details.inclusions && details.inclusions.length > 0 && (
          <div>
            <h3 className="font-bold text-lg text-green-700 mb-3 flex items-center gap-2">
              <i className="fas fa-check-circle"></i>
              يشمل السعر
            </h3>
            <ul className="space-y-2 text-gray-600 list-disc pr-5">
              {details.inclusions.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* لا يشمل */}
        {details.exclusions && details.exclusions.length > 0 && (
          <div>
            <h3 className="font-bold text-lg text-red-700 mb-3 flex items-center gap-2">
              <i className="fas fa-times-circle"></i>
              لا يشمل السعر
            </h3>
            <ul className="space-y-2 text-gray-600 list-disc pr-5">
              {details.exclusions.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
