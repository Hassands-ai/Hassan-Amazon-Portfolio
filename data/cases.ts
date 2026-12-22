export type Tone = "keep" | "watch" | "cut" | "plain";

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  area: "Advertising" | "Listings" | "Research" | "Operations" | "Data";
  context: string;
  figure: { value: string; label: string };
  facts: { value: string; label: string }[];
  sections: { heading: string; body: string[] }[];
  bars?: {
    title: string;
    rows: { label: string; value: number; display: string; tone: Tone }[];
  };
  images: { src: string; w: number; h: number; alt: string; caption: string }[];
  note?: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "amazon-ads-483k",
    title: "$483K in ad sales at a 16.92% ACoS",
    summary:
      "An Amazon Ads account that spent $81.7K between January and August 2026 and returned $5.91 for every dollar.",
    area: "Advertising",
    context: "Amazon Ads, 1 Jan to 23 Aug 2026",
    figure: { value: "16.92%", label: "average ACoS over the period" },
    facts: [
      { value: "$483,075", label: "Ad-attributed sales" },
      { value: "$81,739", label: "Ad spend" },
      { value: "6,965", label: "Purchases" },
      { value: "$11.74", label: "Ad cost per purchase" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "Raising ad budgets is easy. Raising them without paying more for each sale is the hard part, because extra budget tends to flow into broader, less certain searches first.",
        ],
      },
      {
        heading: "How the account is run",
        body: [
          "Research and scaling live in separate campaigns. Auto and broad campaigns look for new search terms on a capped budget. Terms that prove they sell move to exact match, where bids can rise with confidence.",
          "Bids follow conversion data by search term and placement. Terms that collect clicks without orders become negatives, so the next increase in budget goes to what already works.",
        ],
      },
      {
        heading: "What happened",
        body: [
          "Monthly ad sales climbed from January to a peak in June. ACoS dipped to its low point in March, rose above 19% in May as spend jumped, then came back down in June and July.",
          "Sales eased after June and ACoS rose again in August, a part month. That is the point where I would shift budget back to proven exact-match terms before adding any more spend.",
        ],
      },
    ],
    images: [
      {
        src: "/work/ads-console-2026.webp",
        w: 1740,
        h: 904,
        alt: "Amazon Ads console showing $81,739.36 total cost, $483,075.14 sales, 6,965 purchases and 16.92% ACoS for 1 January to 23 August 2026",
        caption: "Amazon Ads console, account view, 1 Jan to 23 Aug 2026.",
      },
    ],
  },
  {
    slug: "search-term-triage",
    title: "13 search terms used 70% of the spend and sold nothing",
    summary:
      "A search term review for a glitter fabric listing that separated the terms worth scaling from the ones quietly draining budget.",
    area: "Advertising",
    context: "Amazon Sponsored Products, fabric category",
    figure: { value: "70%", label: "of reviewed spend had no orders" },
    facts: [
      { value: "33", label: "Search terms reviewed" },
      { value: "$1,224", label: "Sales from 19 winning terms" },
      { value: "$13.87", label: "Spend on those 19 terms" },
      { value: "$81.69", label: "Spend on 13 terms with no orders" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "The largest terms looked relevant. “Glitter fabric” describes the product exactly, and it took 76 clicks without a single order. Judged on relevance alone, nobody would have cut it.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "I pivoted the report by customer search term and sorted every row into one of three groups: scale, watch or cut.",
          "Scale means the term has orders at a low ACoS, so it earns its own exact-match target. Watch means it sells but costs too much, like “fabric” at 57% ACoS. Cut means enough clicks to judge and no orders.",
        ],
      },
      {
        heading: "What it showed",
        body: [
          "The buyers were specific. “Black iridescent fabric” and “metallic fabric by the yard” sold on a few clicks each, while the short generic terms absorbed 234 clicks and returned nothing.",
          "The 13 terms with no orders took $81.69 of the $116.66 reviewed. That money can fund the specific terms instead, with no increase in budget.",
        ],
      },
    ],
    bars: {
      title: "Where the $116.66 went",
      rows: [
        { label: "Cut: 13 terms, no orders", value: 81.69, display: "$81.69", tone: "cut" },
        { label: "Watch: 1 term at 57% ACoS", value: 21.1, display: "$21.10", tone: "watch" },
        { label: "Scale: 19 terms, $1,224 in sales", value: 13.87, display: "$13.87", tone: "keep" },
      ],
    },
    images: [
      {
        src: "/work/search-term-report.webp",
        w: 1765,
        h: 891,
        alt: "Search term report with rows coloured green and blue for converting terms, yellow for one expensive term and red for terms without orders",
        caption: "The working sheet. Figures above cover the 33 rows visible here.",
      },
    ],
    note: "Most winning terms had only a few clicks, so they were promising rather than proven. That is why they move to their own targets first and get bigger bids second.",
  },
  {
    slug: "acos-vs-tacos",
    title: "Why a 37% ACoS was not a problem",
    summary:
      "Ads looked expensive on their own. Against total sales they cost 7.7%, because four out of five dollars came in organically.",
    area: "Advertising",
    context: "Helium 10 Adtomic, Mar to Aug 2026",
    figure: { value: "7.72%", label: "TACoS across six months" },
    facts: [
      { value: "$43,463", label: "Total sales" },
      { value: "$9,026", label: "Sales from ads" },
      { value: "$3,353", label: "Ad spend" },
      { value: "$0.39", label: "Average cost per click" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "ACoS compares ad spend with ad sales only. At 37.15%, this account looked like one that needed its bids cut hard. Doing that blindly can lower organic rank and take away sales the ads never got credit for.",
        ],
      },
      {
        heading: "How I read it",
        body: [
          "I put ad spend against total sales. The answer was 7.72%: the business spent under eight cents on ads for each dollar it sold.",
          "I then compare ACoS with the break-even point of each product, not one target for the account. A product with a 45% margin before ads can carry a 37% ACoS. One with a 25% margin cannot.",
        ],
      },
      {
        heading: "What it means for the plan",
        body: [
          "Bids come down only on products above their own break-even. Everything else is judged on TACoS and organic share, so a cut in ads never shows up later as a drop in rank.",
        ],
      },
    ],
    bars: {
      title: "Where $43,463 in sales came from",
      rows: [
        { label: "Organic sales", value: 34437, display: "$34,437 (79%)", tone: "keep" },
        { label: "Sales from ads", value: 9026, display: "$9,026 (21%)", tone: "plain" },
      ],
    },
    images: [],
  },
  {
    slug: "titanium-vs-burger-press",
    title: "Choosing a private label product with one scorecard",
    summary:
      "Two product ideas measured the same way: titanium cutting boards and burger presses. The averages told very different stories.",
    area: "Research",
    context: "Amazon US, Helium 10 Xray and Google Trends",
    figure: { value: "2.5x", label: "higher average price" },
    facts: [
      { value: "69,824", label: "Monthly searches, cutting board" },
      { value: "37,579", label: "Monthly searches, burger press" },
      { value: "$81,423", label: "Average revenue, cutting board" },
      { value: "$48,823", label: "Average revenue, burger press" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "A product can sell well and still be a poor choice for a new brand. Low prices leave no room for ads, and established listings with thousands of reviews are slow to displace.",
        ],
      },
      {
        heading: "What I compared",
        body: [
          "Each idea got the same scorecard: search volume, average revenue per product, price, reviews, and how many of the top ten earn over $5,000 with fewer than 75 reviews.",
          "Burger presses averaged $16, with leaders above 15,000 reviews. Titanium boards averaged $40, and three of the top ten had fewer than 75 reviews, a sign that newer sellers were still getting in.",
        ],
      },
      {
        heading: "The decision",
        body: [
          "Titanium cutting boards became the final product. At $40 there is room for landed cost, fees and launch advertising in the same sale. At $16 those costs compete with each other.",
          "The trend data also carried a warning. Interest only began in late 2023 and moves in peaks, so I would keep the first order small and reorder on actual sales.",
        ],
      },
    ],
    bars: {
      title: "Average selling price",
      rows: [
        { label: "Titanium cutting board", value: 40, display: "$40", tone: "keep" },
        { label: "Burger press", value: 16, display: "$16", tone: "plain" },
      ],
    },
    images: [
      {
        src: "/work/research-titanium.webp",
        w: 1672,
        h: 941,
        alt: "Product research sheet for titanium cutting boards with Helium 10 Xray data and a Google Trends chart",
        caption: "Final product scorecard with demand and trend data.",
      },
      {
        src: "/work/research-burger-press.webp",
        w: 1774,
        h: 887,
        alt: "Product research sheet for burger presses listing seven competitors with price, revenue and reviews",
        caption: "The burger press scorecard, with competitor detail.",
      },
    ],
  },
  {
    slug: "color-size-variations",
    title: "Color and size variations uploaded with zero errors",
    summary:
      "A fabric catalog organized into parent and child listings through flat files, so shoppers pick a color and length on one page.",
    area: "Listings",
    context: "Amazon US, fabric brand",
    figure: { value: "0", label: "attribute errors on the rows shown" },
    facts: [
      { value: "29", label: "Rows shown, all accepted" },
      { value: "1", label: "Parent listing" },
      { value: "28", label: "Child listings shown" },
      { value: "2", label: "Variation themes: color and size" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "Fabric sells in many colors and several lengths. Listed one by one, every combination competes with the others and starts with no reviews. Grouped badly, Amazon rejects the file or splits the family.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "I built the parent row first with a full update, then attached each child with a partial update. That way existing prices, stock and content are left alone.",
          "Each child carries the same variation theme, its own SKU and UPC, and the same category path. Those are the fields that most often break a family when they do not match.",
        ],
      },
      {
        heading: "What shoppers see",
        body: [
          "A second listing from the same brand shows the finished pattern: one page, with colors as swatches and lengths from 1 to 10 yards as buttons. Reviews collect on the family instead of being scattered over dozens of pages.",
        ],
      },
    ],
    images: [
      {
        src: "/work/flat-file.webp",
        w: 1800,
        h: 1017,
        alt: "Amazon flat file with one parent row and many child rows, all marked success with zero errors",
        caption: "Processed flat file: every visible row accepted.",
      },
      {
        src: "/work/live-variations.webp",
        w: 1800,
        h: 853,
        alt: "Live Amazon listing for crushed velvet fabric with color swatches and six length options",
        caption: "A live listing from the same brand with color and size choices.",
      },
    ],
  },
  {
    slug: "keyword-map-puzzle-book",
    title: "Finding the right shoppers for an ocean puzzle book",
    summary:
      "Keyword research that kept a niche book from chasing “kids books”, a term with 22 times the volume and far less intent.",
    area: "Listings",
    context: "Amazon US, books",
    figure: { value: "22x", label: "volume gap between generic and niche" },
    facts: [
      { value: "1,777", label: "Searches, “ocean coloring book”" },
      { value: "11,515", label: "Searches, “word search”" },
      { value: "39,832", label: "Searches, “kids books”" },
      { value: "3", label: "Books mapped in the same file" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "The biggest keyword is rarely the best one. A parent searching “kids books” could want almost anything. A parent searching “ocean word search” wants this book.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "I split keywords into columns by intent: the ocean theme, the puzzle format, and the child’s age. Each group was sorted by search volume and checked by hand for generic terms.",
          "Theme and format terms go in the title, where they carry the most weight. Age phrases such as “books for 6 year old girls” fit the bullets. Leftover variants go in the backend fields, without repeating words already used.",
        ],
      },
      {
        heading: "Why it helps the ads too",
        body: [
          "The same map becomes the campaign structure. Theme terms go to exact match with stronger bids, format terms to phrase match, and the broad children’s terms stay on a small research budget.",
        ],
      },
    ],
    bars: {
      title: "Monthly searches by type of term",
      rows: [
        { label: "Generic: kids books", value: 39832, display: "39,832", tone: "plain" },
        { label: "Format: word search", value: 11515, display: "11,515", tone: "watch" },
        { label: "Theme: ocean coloring book", value: 1777, display: "1,777", tone: "keep" },
      ],
    },
    images: [
      {
        src: "/work/keyword-research.webp",
        w: 1625,
        h: 968,
        alt: "Keyword research sheet for an ocean word search book, grouped by theme, format and age",
        caption: "Keyword map grouped by theme, format and age.",
      },
    ],
  },
  {
    slug: "aged-inventory",
    title: "86% of the stock on 12 SKUs was over six months old",
    summary:
      "An FBA stock review that found where cash was stuck, paired with a restock plan that counted what was already in storage.",
    area: "Operations",
    context: "Amazon FBA and AWD",
    figure: { value: "759", label: "units older than 180 days" },
    facts: [
      { value: "115", label: "Units past 365 days" },
      { value: "15", label: "SKUs in the restock plan" },
      { value: "103", label: "Cases needed" },
      { value: "29", label: "Cases already in AWD" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "Stock that sits in FBA ties up cash and draws higher storage charges the longer it stays. A second list showed products that needed restocking, so the two had to be planned together.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "I broke available stock into age bands for each SKU and marked everything past 180 days. That gave each product a clear choice: discount it, advertise it, or remove it.",
          "The restock plan worked in full cases, because that is how suppliers ship. I set each SKU’s need against the cases already held in Amazon’s bulk storage.",
        ],
      },
      {
        heading: "What it showed",
        body: [
          "One SKU had 73 of its units past a full year. Most of the rest was in the 181 to 270 day band, still early enough to clear with a price cut before it aged further.",
          "On the restock side, 2,220 units were needed. Netting off stored cases SKU by SKU brings the order down from 103 cases to 75.",
        ],
      },
    ],
    bars: {
      title: "Units by age, 12 SKUs",
      rows: [
        { label: "0 to 90 days", value: 80, display: "80", tone: "keep" },
        { label: "91 to 180 days", value: 40, display: "40", tone: "keep" },
        { label: "181 to 270 days", value: 615, display: "615", tone: "watch" },
        { label: "271 to 365 days", value: 29, display: "29", tone: "cut" },
        { label: "Over 365 days", value: 115, display: "115", tone: "cut" },
      ],
    },
    images: [
      {
        src: "/work/inventory-plan.webp",
        w: 1672,
        h: 941,
        alt: "Two spreadsheets: aged inventory by SKU and age band, and new inventory need by units, cases and AWD stock",
        caption: "Aged stock review and restock plan, with SKUs blurred.",
      },
    ],
  },
  {
    slug: "shipment-reconciliation",
    title: "Tracking 1,420 units and catching the 101 that went missing",
    summary:
      "A shipment tracker that compares what was sent with what Amazon received, so shortfalls are seen while they can still be claimed.",
    area: "Operations",
    context: "Inbound FBA shipments, United States",
    figure: { value: "101", label: "units short on one shipment" },
    facts: [
      { value: "13", label: "Shipments tracked" },
      { value: "1,420", label: "Units sent" },
      { value: "1,319", label: "Units received" },
      { value: "3", label: "Carriers" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "Inbound shipments go missing quietly. Amazon’s status, the carrier’s status and the received count sit in different screens, and nobody notices a gap until a product runs out.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "I put every shipment on one line: ship date, days passed, contents, units sent, units received, carrier status and Amazon status. Days passed changes color as a shipment ages, so the oldest open ones stand out.",
        ],
      },
      {
        heading: "What it showed",
        body: [
          "Twelve of thirteen shipments matched. One did not: 275 units sent, 174 received. That row is the one to open a reconciliation case for, with the invoice and proof of delivery attached.",
        ],
      },
    ],
    bars: {
      title: "The shipment that did not match",
      rows: [
        { label: "Units sent", value: 275, display: "275", tone: "plain" },
        { label: "Units received", value: 174, display: "174", tone: "keep" },
        { label: "Units short", value: 101, display: "101", tone: "cut" },
      ],
    },
    images: [
      {
        src: "/work/shipment-tracker.webp",
        w: 1672,
        h: 941,
        alt: "Shipment tracking sheet with days passed, units sent and received, carrier and Amazon status",
        caption: "Shipment tracker, with order and shipment numbers masked.",
      },
    ],
  },
  {
    slug: "forecasting-and-ai-prototypes",
    title: "Prototypes: demand forecasting and a shopping assistant",
    summary:
      "Two concept designs that bring my data science work into e-commerce. Both use demo data.",
    area: "Data",
    context: "Concept work, demo data",
    figure: { value: "2", label: "concept designs" },
    facts: [],
    sections: [
      {
        heading: "Demand forecasting",
        body: [
          "Most sellers reorder on last month’s sales. This concept puts the forecast, current stock and suggested reorder quantity for each product in one view, and flags likely stockouts early.",
        ],
      },
      {
        heading: "Shopping assistant",
        body: [
          "A chat interface where a shopper describes what they need in plain words and gets a short list with prices and reasons. The same idea can answer order and return questions for a brand’s own store.",
        ],
      },
      {
        heading: "Why I build these",
        body: [
          "My MS is in Data Science. It means I can take a report export, clean it in Python and show a client what to do next, instead of sending a spreadsheet and hoping they read it.",
        ],
      },
    ],
    images: [
      {
        src: "/work/demand-forecast.webp",
        w: 1672,
        h: 941,
        alt: "Concept dashboard for demand forecasting with demo figures",
        caption: "Demand forecasting concept. All figures are demo data.",
      },
      {
        src: "/work/shop-assistant.webp",
        w: 1672,
        h: 941,
        alt: "Concept chat interface recommending headphones with demo prices",
        caption: "Shopping assistant concept. Products and prices are demo data.",
      },
    ],
  },
];
