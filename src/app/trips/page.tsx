// import TripCard from "@/components/TripCard";
// import { MOCK_TRIPS } from "@/lib/trips";
// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "أرشيف الرحلات | شركة زعترة للسياحة والسفر",
//   description:
//     "تصفح أرشيف جميع الرحلات السابقة والحالية من شركة زعترة للسياحة والسفر — رحلات داخلية وخارجية مصممة بشغف.",
// };

// export default function AllTripsPage() {
//   // ننسخ المصفوفة قبل الفرز لأن sort يغيّر المصدر (mutates)
//   // ونحمي من القيم الفارغة باستخدام تاريخ افتراضي
//   const allTrips = [...MOCK_TRIPS].sort(
//     (a, b) =>
//       new Date(b.tripDetails.departures[0]?.depDate ?? "1970-01-01").getTime() -
//       new Date(a.tripDetails.departures[0]?.depDate ?? "1970-01-01").getTime()
//   );

//   return (
//     <div className="bg-gray-100">
//       <div className="container mx-auto px-6 py-16">
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-extrabold text-gray-900">أرشيف رحلاتنا</h1>
//           <p className="text-lg text-gray-600 mt-2">
//             تصفح جميع رحلاتنا، الحالية والسابقة، التي صممناها بشغف لعملائنا.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
//           {allTrips.map((trip) => (
//             <TripCard key={trip.slug} trip={trip} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
