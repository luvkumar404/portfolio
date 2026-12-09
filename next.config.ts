import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/projects/fileshare", destination: "/projects/file-share", permanent: true }];
  },
};

export default nextConfig;
