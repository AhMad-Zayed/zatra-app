import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';

import { MOCK_TRIPS, getActiveTrips } from '@/lib/trips'; // يفضل استخدام getActiveTrips لاحقاً لما توصل WP
import TripDetails from '@/components/TripDetails';
import TripReviews from '@/components/TripReviews';
import AdminSharePanel from '@/components/AdminSharePanel';
import TripCard from '@/components/TripCard';

// اختياري: إعادة توليد الصفحة كل ساعة
export const revalidate = 3600;

// لو بدك تمنع صفحات Slug غير المعرّفة بالستاتيك
export const dynamicParams = false;

// نبني صفحات الاستاتيك لكل الرحلات
export async function generateStaticParams() {
  return MOCK_TRIPS.map((trip) => ({ slug: trip.slug }));
}

// ميتاداتا ديناميكية مع fallback آمن لو الوصف مش موجود
export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const trip = MOCK_TRIPS.find((p) => p.slug === params.slug);

  if (!trip) {
    return {
      title: 'الرحلة غير موجودة | شركة زعترة للسياحة',
      description: 'عذراً، لم نتمكن من العثور على الرحلة المطلوبة.',
      robots: { index: false, follow: false },
    };
  }

  const title = `${trip.title} | شركة زعترة للسياحة`;
  const description =
    // استخدم أي حقل بديل متاح عندك (seoDescription, excerpt, ...). هذا fallback بسيط:
    `رحلة إلى ${trip.tripDetails.destination} لمدة ${trip.tripDetails.durationDays} أيام. أسعار تبدأ من ₪${trip.tripDetails.priceFrom}.`;

  const ogImage = trip.tripDetails.heroImage?.node?.sourceUrl;

  return {
    title,
    description,
    alternates: { canonical: `/trips/${trip.slug}` },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `/trips/${trip.slug}`,
      images: ogImage ? [{ url: ogImage }] : undefined,
      locale: 'ar_PS',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

// صفحة التفاصيل
export default function TripPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const trip = MOCK_TRIPS.find((p) => p.slug === params.slug);
  if (!trip) {
    return notFound();
  }

  // اختر رحلات ذات صلة (يفضّل فعّالة فقط)
  const active = getActiveTrips?.() ?? MOCK_TRIPS;
  const relatedTrips = active.filter((t) => t.slug !== trip.slug).slice(0, 3);

  const showAdminPanel = searchParams?.admin === '1';

  // JSON-LD (سكيما منظمة للرحلة) — مفيد جداً للـ SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Trip',
    name: trip.title,
    image: [trip.tripDetails.heroImage?.node?.sourceUrl].filter(Boolean),
    description: `رحلة إلى ${trip.tripDetails.destination} لمدة ${trip.tripDetails.durationDays} أيام.`,
    offers: {
      '@type': 'Offer',
      price: trip.tripDetails.priceFrom,
      priceCurrency: 'ILS',
      availability: 'https://schema.org/InStock',
    },
    // أضف تواريخ الانطلاق إن رغبت:
    // itinerary: trip.tripDetails.departures.map(d => ({ '@type': 'Event', startDate: d.depDate }))
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end justify-start text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src={trip.tripDetails.heroImage.node.sourceUrl}
            alt={trip.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-6 pb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg max-w-3xl">
            {trip.title}
          </h1>
        </div>
      </section>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        // @ts-ignore: JSON.stringify types
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Main Content */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-6">
          <TripDetails trip={trip} />
          <TripReviews tripSlug={trip.slug} tripTitle={trip.title} />
          {showAdminPanel && <AdminSharePanel trip={trip} />}
        </div>
      </div>

      {/* Related Trips */}
      {relatedTrips.length > 0 && (
        <section className="bg-gray-100 py-16">
          <div className="container mx-auto px-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              قد تعجبك أيضاً هذه الرحلات
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedTrips.map((t) => (
                <TripCard key={t.slug} trip={t} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
