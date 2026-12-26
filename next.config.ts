import type { NextConfig } from "next";

/** Studies that were taken down. Old links go to the list instead of a 404. */
const retired = ["walmart-listing-score", "ebay-ad-mix", "noon-ramadan-launch", "shopify-conversion-plan", "tiktok-creator-launch", "temu-clearance", "amazon-uae-bilingual", "prime-day-budget", "main-image-test", "eight-week-launch", "wholesale-buy-check", "acos-vs-tacos"];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/case-studies/uk-seller-feedback", destination: "/case-studies/seller-feedback", permanent: false },
      ...retired.map((s) => ({ source: `/case-studies/${s}`, destination: "/case-studies", permanent: false })),
    ];
  },
};

export default nextConfig;
