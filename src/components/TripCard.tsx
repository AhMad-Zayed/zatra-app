type Trip = {
  title: string;
  destination: string;
  durationDays: number;
  priceFrom: number;
  image: string;
};

export default function TripCard({ trip }: { trip: Trip }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:scale-[1.02] transition">
      <img src={trip.image} alt={trip.title} className="h-56 w-full object-cover" />
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-2xl font-extrabold text-gray-900 mb-2">{trip.title}</h3>
        <p className="text-gray-500 mb-4 text-sm">الوجهة: {trip.destination} – {trip.durationDays} أيام</p>
        <div className="mt-auto pt-4 border-t border-gray-200 flex justify-between items-center">
          <div>
            <span className="text-sm text-gray-500">تبدأ من</span>
            <p className="text-2xl font-bold text-indigo-600">₪{trip.priceFrom}</p>
          </div>
          <a href={`/trips/${trip.title}`} className="px-5 py-2 bg-indigo-100 text-indigo-700 rounded-lg font-semibold hover:bg-indigo-200">
            عرض التفاصيل
          </a>
        </div>
      </div>
    </div>
  );
}
