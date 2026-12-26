export const site = {
  name: "Hassan Iqbal",
  role: "Amazon private label and PPC specialist",
  url: "https://hassan-ecommerce-pro.vercel.app",
  email: "mrhassaniqbal67@gmail.com",
  phone: "+92 320 6759926",
  whatsapp: "923206759926",
  linkedin: "https://www.linkedin.com/in/hassan-iqbal-153346297/",
  cv: "/Hassan_Iqbal_CV.pdf",
};

/** A WhatsApp link that opens with the message already written. */
export const wa = (text = "Hi Hassan, I found your portfolio. Here is my product or store link: ") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** Headline numbers on the homepage. Update these as your totals grow. */
export const stats = [
  { value: "15+", label: "accounts I manage right now" },
  { value: "5 years", label: "in marketplace e-commerce" },
  { value: "$1.47M", label: "sales in one US account, 2026" },
  { value: "50+", label: "brands worked with" },
];

export const markets = ["USA", "United Kingdom", "Europe", "UAE", "Saudi Arabia"];

/** Categories visible in the case studies and past roles. Add to this list as it grows. */
export const industries = ["Home and kitchen", "Fragrance", "Fabric and crafts", "Books", "Toys and games"];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Marketplaces", href: "/marketplaces" },
  { label: "Results", href: "/results" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

export type Job = {
  title: string;
  company: string;
  place?: string;
  dates: string;
  points: string[];
};

export const jobs: Job[] = [
  {
    title: "Team Lead, Operations and PPC",
    company: "Treszon",
    dates: "Apr 2026 to present",
    points: [
      "Lead the operations and PPC team: set priorities, assign work and review output quality.",
      "Direct Amazon PPC strategy, from campaign structure and budgets to bids and search term optimization.",
      "Oversee daily marketplace operations: listings, catalog, inventory and account health.",
      "Track ACoS, TACoS and sales KPIs, and report performance and next steps to management.",
    ],
  },
  {
    title: "E-Commerce Specialist, Amazon PPC and Brand Growth",
    company: "Attar Mist LLC",
    place: "Lahore, Pakistan",
    dates: "Sep 2024 to Apr 2026",
    points: [
      "Owned Amazon PPC strategy end to end across all campaign types.",
      "Cut wasted ad spend and improved ACoS and TACoS through restructuring and negative keywords.",
      "Led product launch campaigns for keyword ranking, with upgraded A+ Content and listing copy.",
      "Managed FBA inventory and shipments, and grew the brand on eBay, Walmart and Temu.",
    ],
  },
  {
    title: "Amazon Listing Optimization and Catalog Specialist",
    company: "Worth IT Solutions",
    place: "Lahore, Pakistan",
    dates: "May 2023 to Aug 2024",
    points: [
      "Improved organic ranking and conversion through keyword research, indexing and SEO copy.",
      "Resolved complex variation structures and backend listing issues with flat files.",
      "Ran competitor gap analysis to find underserved ranking opportunities.",
      "Aligned listing content with paid campaigns alongside the PPC team.",
    ],
  },
  {
    title: "Amazon Wholesale and Online Arbitrage Specialist",
    company: "Sonet Expedite",
    place: "Lahore, Pakistan",
    dates: "Jan 2022 to Feb 2023",
    points: [
      "Ran wholesale and online arbitrage end to end, validating products in Keepa and SellerAmp.",
      "Optimized pricing to hold the Buy Box while protecting margin.",
      "Handled inventory planning, supplier negotiation and account health.",
    ],
  },
];

export const education = [
  {
    degree: "MS Data Science",
    school: "University of Lahore",
    dates: "Feb 2025 to Dec 2026",
    note: "Completed",
  },
  {
    degree: "BS Mathematics",
    school: "University of Education, Lahore",
    dates: "Aug 2019 to May 2023",
    note: "Completed",
  },
];

export const skills = [
  {
    name: "Product and sourcing",
    items:
      "Product hunting, market gap finding, Alibaba and 1688 sourcing, supplier negotiation, product development, private label, white label, micro private label",
  },
  {
    name: "Advertising",
    items:
      "Sponsored Products, Sponsored Brands including video, Sponsored Display, search term harvesting, negative keywords, bid and placement adjustments, dayparting, launch and ranking campaigns, brand defense",
  },
  {
    name: "Listings and catalog",
    items:
      "Listing SEO, backend keywords, A+ Content, Brand Stores, flat files, bulk uploads, parentage fixes, suppressed and stranded listing recovery, Amazon Custom",
  },
  {
    name: "Operations",
    items:
      "FBA and FBM, demand forecasting, restock planning, shipment creation, landed cost, supplier sourcing, account health and compliance",
  },
  {
    name: "Analysis",
    items:
      "Brand Analytics, Search Query Performance, SKU profitability, Python, Pandas, Power BI, Excel, Google Sheets, machine learning",
  },
  {
    name: "Tools",
    items:
      "Helium 10 (certified): Cerebro, Magnet and Adtomic. Jungle Scout, Keepa, SellerAmp, Seller Central, Amazon Ads Console",
  },
];
