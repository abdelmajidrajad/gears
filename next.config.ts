import type { NextConfig } from "next";

// Extra dev-server origins (e.g. a LAN address for phone testing) are opt-in
// via NEXT_ALLOWED_DEV_ORIGINS so the allowlist is never widened on shared
// branches. Comma-separated.
const allowedDevOrigins = process.env.NEXT_ALLOWED_DEV_ORIGINS?.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// GitHub Pages serves this repo from https://mostafaamer-dev.github.io/gears-new-front-website/
// so production builds need the repo name as base path. Dev stays at "/" so
// `npm run dev` keeps working at http://localhost:3000.
const basePath = process.env.NODE_ENV === "production" ? "/gears-new-front-website" : "";

const nextConfig: NextConfig = {
  ...(allowedDevOrigins?.length ? { allowedDevOrigins } : {}),

  // Static export: `next build` writes a fully static site to ./out, which the
  // GitHub Actions workflow uploads to Pages. `npm start` is no longer usable.
  output: "export",

  // Pages is a static file host, so deep links must resolve to a directory
  // index (out/about-us/index.html) rather than out/about-us.html.
  trailingSlash: true,

  basePath,

  images: {
    // The Next.js image optimizer needs a Node server; static hosting must
    // receive the original files.
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "flagcdn.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
};

export default nextConfig;
