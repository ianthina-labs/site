import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { withMicrofrontends } from "@vercel/microfrontends/next/config";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const optionalEmpty = path.join(rootDir, "vendor/optional-empty.js");

const nextConfig: NextConfig = {
  transpilePackages: ["@ianthina/ui"],
  turbopack: {
    resolveAlias: {
      // Optional peers for LiveShell3D — hub uses static LiveShell / ConstructionSpiral.
      three: "./vendor/optional-empty.js",
      "@react-three/fiber": "./vendor/optional-empty.js",
      "@react-three/drei": "./vendor/optional-empty.js",
    },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  webpack: (config) => {
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...config.resolve.alias,
      three: optionalEmpty,
      "@react-three/fiber": optionalEmpty,
      "@react-three/drei": optionalEmpty,
    };
    return config;
  },
};

export default withMicrofrontends(nextConfig, { appName: "ianthina-site" });
