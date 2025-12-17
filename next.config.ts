import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: {
    // @ts-expect-error - buildActivity is missing in the type definition but works at runtime
    buildActivity: false,
    appIsrStatus: false,
  },
};

export default nextConfig;
