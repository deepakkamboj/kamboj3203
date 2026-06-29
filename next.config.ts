import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGitHubPages ? "/kamboj3203" : "",
  assetPrefix: isGitHubPages ? "/kamboj3203/" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isGitHubPages ? "/kamboj3203" : "",
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
