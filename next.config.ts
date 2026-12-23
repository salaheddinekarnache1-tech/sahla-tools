import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  experimental: {
    agentFeedback: true,
  },

  webpack(config) {
    config.resolve.conditionNames = [
      ...(config.resolve.conditionNames ?? []),
      "onnxruntime-web-use-extern-wasm",
    ];

    return config;
  },
};

export default nextConfig;