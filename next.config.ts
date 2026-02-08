import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // ✅ STATIC EXPORT (Next 14+ / 15)

  images: {
    unoptimized: true, // ✅ REQUIRED for static export
    domains: [
      "avatars.githubusercontent.com",
      "firebasestorage.googleapis.com",
      "wellfound.com",
      "raw.githubusercontent.com",
      "seeklogo.com",
      "miro.medium.com",
      "encrypted-tbn0.gstatic.com",
      "static.beebom.com",
      "github.com",
      "media.licdn.com",
      "cdn-icons-png.flaticon.com",
    ],
  },
};

export default nextConfig;
