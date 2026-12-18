import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker는 서버 실행 파일을 포함하고, 일반 로컬 빌드는 next start를 유지한다.
  output: process.env.BUILD_STANDALONE === "1" ? "standalone" : undefined,
  cacheComponents: true,
  partialPrefetching: true,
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
