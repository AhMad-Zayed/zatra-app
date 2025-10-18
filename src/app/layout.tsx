// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";


const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "700", "900"],
  display: "swap",
  fallback: ["system-ui", "Arial"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zatratravel.com"),
  title: "شركة زعترة للسياحة والسفر | اكتشف العالم معنا",
  description:
    "نصمم لك تجارب سفر فريدة لا تُنسى. شغفنا هو صناعة رحلتك التي تبقى في الذاكرة.",
  openGraph: {
    type: "website",
    url: "/",
    title: "شركة زعترة للسياحة والسفر",
    description:
      "رحلات مصممة بعناية وتجارب سفر لا تُنسى.",
    siteName: "Zaatra Travel",
    images: [
      { url: "/og.jpg", width: 1200, height: 630, alt: "Zaatra Travel" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "شركة زعترة للسياحة والسفر",
    description: "رحلات مصممة بعناية وتجارب سفر لا تُنسى.",
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#111827",
  colorScheme: "light",
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

// ملاحظة: أزلنا Font Awesome عبر CDN. استبدله بـ react-icons أو SVGs محلية.

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} bg-gray-50 text-gray-800`}>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
