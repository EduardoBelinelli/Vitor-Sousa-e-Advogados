import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Permite verificar builds numa pasta separada sem atrapalhar o `npm run dev`
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
};

export default nextConfig;
