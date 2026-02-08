/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // ลบหรือ Comment บรรทัด basePath และ assetPrefix ออก
  images: {
    unoptimized: true,
  },
};

export default nextConfig;