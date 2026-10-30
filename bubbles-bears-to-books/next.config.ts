import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};
export default function config(phase:string):NextConfig {
  return {...nextConfig,distDir:phase===PHASE_DEVELOPMENT_SERVER?".next-dev":".next"};
}
