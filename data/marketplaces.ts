export type Marketplace = {
  slug: string;
  name: string;
  basis: "Hands-on" | "Playbook";
  basisNote: string;
  photo: string;
  headline: string;
  summary: string;
  different: { heading: string; body: string }[];
  plan: { when: string; what: string }[];
  example: { title: string; intro: string; rows: [string, string][]; result: string };
  arabic?: { en: string; ar: string };
  sources?: { label: string; href: string }[];
};

export const marketplaces: Marketplace[] = [
  {
    slug: "amazon",
    photo: "laptop_ads",
    name: "Amazon",
    basis: "Hands-on",
    basisNote: "My main channel since 2022: private label, wholesale and arbitrage.",
    headline: "Ads, listings and stock run as one plan",
    summary:
      "PPC, listing SEO and FBA planning managed together, so ad spend builds organic rank and never pushes a product that is about to run out.",
    different: [
      {
        heading: "Ads and rank feed each other",
        body: "Sales from ads help a product rank, and rank lowers the need for ads. I judge campaigns on TACoS as well as ACoS for that reason.",
      },
      {
        heading: "Stock is a marketing decision",
        body: "Running out resets momentum that ads paid for. Launch budgets are set against units on hand and lead time.",
      },
    ],
    plan: [
      { when: "Week 1", what: "Audit campaigns, search terms, listings and account health. Work out break-even ACoS for each product." },
      { when: "Week 2", what: "Separate research, scaling and brand campaigns. Add negatives and fix weak titles, images and backend terms." },
      { when: "Weeks 3 and 4", what: "Move proven terms to exact match, adjust placements and report on TACoS and margin." },
    ],
    example: {
      title: "Break-even ACoS on a $40 product",
      intro: "The number every bid should be based on.",
      rows: [
        ["Selling price", "$40.00"],
        ["Landed cost", "$9.00"],
        ["Referral fee at 15%", "$6.00"],
        ["Fulfillment", "$6.00"],
        ["Left before ads", "$19.00"],
      ],
      result: "Break-even ACoS is 47.5%. Below it the ad sale makes money, above it the sale costs money.",
    },
  },
  {
    slug: "walmart",
    photo: "jars",
    name: "Walmart",
    basis: "Hands-on",
    basisNote: "Listing quality, catalog setup and Walmart Connect ads.",
    headline: "Fix the listing score, then buy the traffic",
    summary:
      "Walmart grades every listing on content, price, shipping and reviews. I raise that score first, because ads cannot rescue a weak offer.",
    different: [
      {
        heading: "Price is checked outside Walmart",
        body: "Walmart compares your price with other websites. A lower price on Amazon can hurt the same product here, so pricing is set across channels.",
      },
      {
        heading: "Service scores unlock the badge",
        body: "The Pro Seller badge depends on delivery, cancellations, response rate and content quality. I track them as closely as ad results.",
      },
    ],
    plan: [
      { when: "Week 1", what: "Review the Listing Quality dashboard and sort items by score and sales potential." },
      { when: "Week 2", what: "Rewrite titles and key features, complete attributes and close price gaps." },
      { when: "Weeks 3 and 4", what: "Start Sponsored Products on the strongest items: automatic campaigns to discover terms, manual ones to scale them." },
    ],
    example: {
      title: "How far is this account from the Pro Seller tier?",
      intro: "An example account measured against Walmart’s published thresholds.",
      rows: [
        ["On-time delivery", "96%, needs 95%"],
        ["Cancellations", "1.2%, limit 1.5%"],
        ["Seller response rate", "97%, needs 95%"],
        ["Shipping speed score", "55%, needs 50%"],
        ["Content quality score", "72%, needs 75%"],
      ],
      result: "On these measures, content is the only gap. Better titles, images and attributes are the next job, not more ads.",
    },
    sources: [
      { label: "Walmart Pro Seller Program", href: "https://marketplace.walmart.com/pro-seller" },
      {
        label: "Walmart Listing Quality dashboard",
        href: "https://marketplacelearn.walmart.com/guides/Listing%20optimization/Items%20and%20inventory/Listing-quality-and-rewards-dashboard",
      },
    ],
  },
  {
    slug: "ebay",
    photo: "phone",
    name: "eBay",
    basis: "Hands-on",
    basisNote: "Listing SEO, item specifics, pricing and Promoted Listings.",
    headline: "Pay for the sale before you pay for the click",
    summary:
      "eBay lets you advertise on commission or by the click. I start with commission, then buy clicks only where the conversion rate earns it.",
    different: [
      {
        heading: "Item specifics decide who sees you",
        body: "Buyers filter by brand, size, color and material. A blank field removes the listing from those results, so I fill them all.",
      },
      {
        heading: "Two ad models, two kinds of risk",
        body: "General campaigns charge a share of the sale. Priority campaigns charge for every click, sale or no sale.",
      },
    ],
    plan: [
      { when: "Week 1", what: "Complete item specifics, tidy titles and check prices against sold listings." },
      { when: "Week 2", what: "Launch a general campaign across the catalog at a rate the margin can carry." },
      { when: "Weeks 3 and 4", what: "Move the best converters into a small priority campaign and compare the real cost per sale." },
    ],
    example: {
      title: "Commission or clicks on a $40 item?",
      intro: "An example with a 5% ad rate against a $0.40 click.",
      rows: [
        ["General campaign, 5% of the sale", "$2.00 per sale"],
        ["Priority campaign at 5% conversion", "$8.00 per sale"],
        ["Priority campaign at 10% conversion", "$4.00 per sale"],
        ["Priority campaign at 20% conversion", "$2.00 per sale"],
      ],
      result: "Clicks match the commission cost only when one click in five becomes a sale. Most items should start on general.",
    },
    sources: [
      { label: "eBay Promoted Listings overview", href: "https://www.ebay.com/help/selling/ebay-advertising/promoted-listings-overview?id=5295" },
    ],
  },
  {
    slug: "noon",
    photo: "gulf",
    name: "Noon",
    basis: "Playbook",
    basisNote: "My launch plan for the Gulf, informed by my work on an Amazon.ae account.",
    headline: "Launch in the Gulf in two languages",
    summary:
      "A plan for brands entering the UAE and Saudi Arabia: real Arabic content, the right fulfillment for each product, and stock timed to the Gulf calendar.",
    different: [
      {
        heading: "Free text is not translated for you",
        body: "Noon translates dropdown values between English and Arabic. Descriptions and feature bullets are the seller’s job, so I plan both languages from the start.",
      },
      {
        heading: "Fulfillment is chosen product by product",
        body: "Fast sellers go to Noon’s warehouse (FBN). Bulky or slow items can ship from the seller (FBP), which avoids paying to store them.",
      },
    ],
    plan: [
      { when: "Week 1", what: "Pick the first products by margin after fees, confirm barcodes and research terms in both languages." },
      { when: "Week 2", what: "Publish English and Arabic content and send the fastest movers to FBN." },
      { when: "Weeks 3 and 4", what: "Start Noon Ads on items with reviews and stock. Plan inventory for Ramadan, Eid and White Friday." },
    ],
    example: {
      title: "One product, two shoppers",
      intro: "The same title written for each language, with the product type first in both.",
      rows: [],
      result: "The Arabic opens with “مبخرة”, the word a Gulf shopper types for an incense burner. It is written for that search, not translated word by word.",
    },
    arabic: {
      en: "Electric Bakhoor Burner, 16 cm, Gold",
      ar: "مبخرة كهربائية للبخور، 16 سم، ذهبي",
    },
    sources: [
      { label: "Noon listing FAQ", href: "https://helpcenter.noon.partners/en/category/product-listing/listing-products-on-noon-faq" },
      { label: "Sell on Noon", href: "https://sell.noon.com/" },
    ],
  },
  {
    slug: "shopify",
    photo: "serum",
    name: "Shopify",
    basis: "Playbook",
    basisNote: "My plan for a brand store, built on my product page and on-page SEO work for brand websites.",
    headline: "A store that keeps the customer",
    summary:
      "A plan for sellers who want customers of their own: product pages that answer objections, search-friendly collections, and ad targets based on margin.",
    different: [
      {
        heading: "Trust has to be built on the page",
        body: "Marketplace shoppers already trust the checkout. A new store has to show delivery times, returns and reviews before anyone pays.",
      },
      {
        heading: "The second order is the profit",
        body: "You own the customer list. Email after purchase and refill reminders matter as much as the first ad.",
      },
    ],
    plan: [
      { when: "Week 1", what: "Check speed, mobile checkout, tracking and the ten most visited pages." },
      { when: "Week 2", what: "Rebuild key product pages, add collection copy and connect product data to Google." },
      { when: "Weeks 3 and 4", what: "Set up abandoned cart and post-purchase emails, then test ads against break-even ROAS." },
    ],
    example: {
      title: "Break-even ROAS on a $45 order",
      intro: "An example order, assuming a payment fee of 2.9% plus $0.30.",
      rows: [
        ["Order value", "$45.00"],
        ["Product cost", "$14.00"],
        ["Shipping", "$6.00"],
        ["Payment fee", "$1.61"],
        ["Left before ads", "$23.39"],
      ],
      result: "Break-even ROAS is 1.92. An ad returning 1.5 loses money on the first order and only works if customers come back.",
    },
  },
  {
    slug: "tiktok-shop",
    photo: "creator",
    name: "TikTok Shop",
    basis: "Hands-on",
    basisNote: "Listing setup, creator and affiliate collaboration, promotions.",
    headline: "Let creators do the demonstrating",
    summary:
      "Products sell here when someone shows them working. I set the commission the margin can carry, then brief creators on the one thing to show.",
    different: [
      {
        heading: "Nobody is searching",
        body: "Shoppers are being entertained, not comparing options. The first seconds of video do the work a title does on Amazon.",
      },
      {
        heading: "Commission is your ad budget",
        body: "Creators are paid when they sell. The rate has to be good enough to attract them and low enough to leave a profit.",
      },
    ],
    plan: [
      { when: "Week 1", what: "Choose products that can be shown in ten seconds, set up listings and work out the highest safe commission." },
      { when: "Week 2", what: "Send samples to a small group of creators with a one-page brief." },
      { when: "Weeks 3 and 4", what: "Repeat the angles that sold, raise commission for proven creators and guard stock." },
    ],
    example: {
      title: "What a 15% creator commission leaves",
      intro: "An example $30 product, assuming a 6% platform fee.",
      rows: [
        ["Selling price", "$30.00"],
        ["Landed cost", "$7.00"],
        ["Shipping", "$5.00"],
        ["Platform fee", "$1.80"],
        ["Creator commission", "$4.50"],
      ],
      result: "$11.70 is left per sale. That leaves room for a launch coupon, but not for a 40% discount.",
    },
  },
  {
    slug: "temu",
    photo: "cartons",
    name: "Temu",
    basis: "Hands-on",
    basisNote: "Product onboarding, catalog management, price and stock control.",
    headline: "Know your floor price before you list",
    summary:
      "Temu rewards low prices, which makes it easy to sell a lot and earn nothing. I set a floor for every product and hold it.",
    different: [
      {
        heading: "Price pressure never stops",
        body: "Low prices win placement. Without a floor, each small reduction feels reasonable until the margin has gone.",
      },
      {
        heading: "It suits some products only",
        body: "Clearance stock, simple accessories and unbranded lines fit. A premium brand’s hero product usually does not.",
      },
    ],
    plan: [
      { when: "Week 1", what: "Choose products that will not undercut your Amazon or Walmart prices, and set floors." },
      { when: "Week 2", what: "Upload the catalog with clean images, sizes and variants." },
      { when: "Weeks 3 and 4", what: "Watch stock daily, drop products that only sell below the floor and keep the rest." },
    ],
    example: {
      title: "The lowest price worth accepting",
      intro: "An example product with a 20% margin target.",
      rows: [
        ["Landed cost", "$6.00"],
        ["Packing and handling", "$1.50"],
        ["Total cost", "$7.50"],
        ["Margin target", "20%"],
      ],
      result: "The floor is $9.38. Any lower and the product leaves the channel.",
    },
  },
];
