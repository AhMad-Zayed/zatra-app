/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow images from your WordPress domain
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'zatratravel.com', // !! مهم: استبدل هذا بدومين الووردبريس الفعلي
        port: '',
        pathname: '/wp-content/uploads/**',
      },
       {
        protocol: 'https',
        hostname: 'images.unsplash.com', // For placeholder images
      },
    ],
  },
};

export default nextConfig;
