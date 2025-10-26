/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow images from your WordPress domain and placeholders
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zatratravel.com", // الدومين الأساسي
        port: "",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "www.zatratravel.com", // (إضافة من عندك)
      },
      {
        protocol: "https",
        hostname: "secure.gravatar.com", // (إضافة من عندك)
      },
      {
        protocol: "https",
        hostname: "placehold.co", // (إضافة من عندك)
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com", // (موجود سابقاً)
      },
    ],
  },
};

export default nextConfig;
