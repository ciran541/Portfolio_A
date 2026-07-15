import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder art is local SVG; safe because we only serve our own
    // static files. Remove once real raster/AVIF project images land.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
    // Allow project images hotlinked from the Behance CDN
    remotePatterns: [
      { protocol: "https", hostname: "mir-s3-cdn-cf.behance.net" },
      { protocol: "https", hostname: "mir-cdn.behance.net" },
    ],
  },
};

export default nextConfig;
