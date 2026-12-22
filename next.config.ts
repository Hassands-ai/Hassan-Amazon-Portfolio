import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep links to the previous version of the site working.
  async redirects() {
    return [
      { source: "/about", destination: "/experience", permanent: false },
      { source: "/skills", destination: "/experience", permanent: false },
      { source: "/results", destination: "/case-studies", permanent: false },
      { source: "/process", destination: "/services", permanent: false },
    ];
  },
};

export default nextConfig;
