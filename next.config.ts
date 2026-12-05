import type { NextConfig } from "next";

// A static site: `pnpm build` writes out/, which is copied to the web root.
// trailingSlash gives /desktop/ its own folder (desktop/index.html).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
