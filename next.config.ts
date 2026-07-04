import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "made-byshape.transforms.svdcdn.com",
      },
      {
        protocol: "https",
        hostname: "servd-made-byshape.b-cdn.net",
      },
    ],
  },
};

export default nextConfig;
