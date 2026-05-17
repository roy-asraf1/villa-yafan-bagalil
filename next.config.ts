import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repo = "villa-yafan-bagalil";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: isProd ? `/${repo}` : "",
  assetPrefix: isProd ? `/${repo}/` : "",
};

export default nextConfig;
