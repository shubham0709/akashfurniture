import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "e7.pngegg.com",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "images.seeklogo.com",
      },
    ],
    domains: [
      "1000logos.net",
      "encrypted-tbn0.gstatic.com",
      "cpimg.tistatic.com",
      "5.imimg.com",
      "image.made-in-china.com",
      "palletfurniture.in",
      "www.jaypackaging.co.in",
      "bmr-pallets.com",
      "drive.google.com",
    ],
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
