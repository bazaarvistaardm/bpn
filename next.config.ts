import type { NextConfig } from "next";

// The GitHub Pages project is hosted under /sample2/. Local development can
// continue at the origin root; the Pages build opts into its public base path.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.SAMPLE_BASE_PATH ?? "",
  images: { unoptimized: true },
};
export default config;
