import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@ianthina/ui"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
