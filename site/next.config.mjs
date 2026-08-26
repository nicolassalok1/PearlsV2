/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Les images sont déjà exportées aux tailles exactes validées par check.py :
  // on les sert telles quelles, sans transformation.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/:all*(webp|mp4|webm|jpg)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
