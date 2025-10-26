// import { notFound } from "next/navigation";
// import { MOCK_TRIPS, getTripStatus } from "@/lib/trips";
// import TripDetails from "@/components/TripDetails";
// import Image from "next/image";
// import { FaMapMarkerAlt, FaClock } from "react-icons/fa";

// type Props = {
//   params: { slug: string };
// };

// export async function generateStaticParams() {
//   return MOCK_TRIPS.map((trip) => ({ slug: trip.slug }));
// }

// export default function TripPage({ params }: Props) {
//   const trip = MOCK_TRIPS.find((t) => t.slug === params.slug);

//   if (!trip) return notFound();

//   const { tripDetails } = trip;
//   const { status } = getTripStatus(trip);

//   return (
//     <div className="bg-gray-50">
//       <div className="relative w-full h-[400px] md:h-[500px]">
//         <Image
//           src={
//             tripDetails.heroImage?.node?.sourceUrl ||
//             "https://placehold.co/1200x500/a3bffa/ffffff?text=Zaatra+Travel"
//           }
//           alt={trip.title}
//           fill
//           className="object-cover"
//           priority
//         />
//         <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
//           <h1 className="text-white text-4xl md:text-5xl font-extrabold text-center drop-shadow-lg">
//             {trip.title}
//           </h1>
//         </div>
//       </div>

//       <div className="container mx-auto px-6 py-12">
//         <div className="mb-8">
//           <div className="flex flex-wrap items-center gap-4 text-gray-600">
//             <span className="inline-flex items-center gap-2">
//               <FaMapMarkerAlt className="text-indigo-500" />
//               {tripDetails.destination}
//             </span>
//             <span className="inline-flex items-center gap-2">
//               <FaClock className="text-indigo-500" />
//               {tripDetails.durationDays} أيام
//             </span>
//           </div>

//           <div className="mt-4">
//             {status === "انتهت" && (
//               <span className="inline-block bg-red-600 text-white text-sm font-semibold px-4 py-1 rounded-full">
//                 انتهت
//               </span>
//             )}
//             {status === "مقاعد محدودة" && (
//               <span className="inline-block bg-amber-400 text-indigo-900 text-sm font-semibold px-4 py-1 rounded-full">
//                 مقاعد محدودة
//               </span>
//             )}
//             {status === "متاحة" && (
//               <span className="inline-block bg-green-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
//                 متاحة الآن
//               </span>
//             )}
//           </div>
//         </div>

//         {/* ✅ وصف وتفاصيل الرحلة */}
//         <TripDetails trip={trip} />

//         {/* ✅ السعر */}
//         <div className="mt-8 bg-white p-6 rounded-2xl shadow flex justify-between items-center">
//           <div>
//             <span className="text-sm text-gray-500">السعر يبدأ من</span>
//             <p className="text-3xl font-bold text-indigo-700">
//               ₪{tripDetails.priceFrom.toLocaleString()}
//             </p>
//           </div>
//           <button
//             disabled={status === "انتهت"}
//             className={`px-6 py-3 rounded-lg font-semibold transition ${
//               status === "انتهت"
//                 ? "bg-gray-200 text-gray-500 cursor-not-allowed"
//                 : "bg-indigo-600 text-white hover:bg-indigo-700"
//             }`}
//           >
//             احجز الآن
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }
