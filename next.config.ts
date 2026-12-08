import type { NextConfig } from "next";

// No GitHub Pages o site fica em https://<usuario>.github.io/<repo>/
// O workflow define PAGES_BASE_PATH (ex.: "/albuns-da-duda"). Localmente fica vazio.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
