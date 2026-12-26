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
  images: { src: string; w: number; h: number; alt: string; caption: string; detail?: string }[];
  note?: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "usa-account-1-47m",
    title: "Growing a USA account 85% to $1.47M",
    summary:
      "Sales rose from $795K to $1.47M over the same dates, while units grew 27%. The account earned more from every unit it shipped.",
    area: "Advertising",
    context: "Amazon US, 1 Jan to 16 Dec 2026",
    figure: { value: "+85%", label: "sales against the same dates in 2025" },
    facts: [
      { value: "$1,472,208", label: "Ordered product sales" },
      { value: "69,009", label: "Units ordered" },
      { value: "48,176", label: "Order items" },
      { value: "$21.33", label: "Sales per unit, up from $14.65" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "This private label account was already selling over 54,000 units in the same period a year earlier. At that size, the easy wins are gone. The goal was to grow sales without simply buying more low-value orders.",
        ],
      },
      {
        heading: "What I did",
        body: [
          "On the ads, I expanded the search terms that were already winning and kept always-on campaigns behind the hero ASINs. Separate PPC defended the brand’s own terms and targeted competitor ASINs.",
          "On the listings, I refreshed content, images and A+ Content as the catalog matured, with core keywords worked in for organic rank.",
          "Pricing and promotions were timed around peak demand, stock was planned ahead of growth, and the whole account was reviewed every week.",
        ],
      },
      {
        heading: "What happened",
        body: [
          "Sales finished 85% ahead of the year before. The strongest sustained run came at the end: from 1 September to 16 December, sales reached $697,023, which is 96% up on the same weeks of 2025.",
          "The most useful number is quieter. From 1 October to 16 December, units were almost level, up 2%, yet sales rose 71%. Growth came from the value of each unit sold, not from volume alone.",
        ],
      },
    ],
    bars: {
      title: "Sales, 1 Jan to 16 Dec",
      rows: [
        { label: "2025", value: 795182, display: "$795,182", tone: "plain" },
        { label: "2026", value: 1472209, display: "$1,472,209", tone: "keep" },
      ],
    },
    images: [
      {
        src: "/work/us-account-2026.webp", w: 1100, h: 630,
        alt: "Seller Central sales snapshot for 1 January to 16 December 2026 showing $1,472,208.50 in sales and 69,009 units",
        caption: "The full year: $1.47M from 69,009 units",
        detail: "The same dates a year earlier closed at $795,181.85 and 54,277 units, shown at the bottom of the screen. July includes one unusually large sales day, so I judge the trend on the months after it.",
      },
      {
        src: "/work/us-account-sep-dec.webp", w: 1100, h: 634,
        alt: "Seller Central sales snapshot for 1 September to 16 December 2026 showing $697,023 in sales against $356,374.88 a year earlier",
        caption: "September to mid-December: sales up 96%",
        detail: "$697,023 against $356,375 a year before. The teal line is 2026 and the orange line is 2025. This period is part of the $1.47M above, not added to it.",
      },
      {
        src: "/work/us-account-oct-dec.webp", w: 1100, h: 633,
        alt: "Seller Central sales snapshot for 1 October to 16 December 2026 showing $542,284 in sales and 22,132 units",
        caption: "Peak season: 71% more sales from 2% more units",
        detail: "$542,284 from 22,132 units, against $316,220 from 21,787. Sales per unit rose from $14.51 to $24.50. The unit lines overlap on the left while the sales lines separate on the right.",
      },
    ],
    note: "All three screens show the same account over shorter and shorter windows, so their totals overlap.",
  },
  {
    slug: "titanium-cutting-board-ppc",
    title: "A titanium cutting board at 15.5% ACoS in December",
    summary:
      "Clicks cost twice as much in December, and the ads were still far more profitable, because the clicks were turning into orders.",
    area: "Advertising",
    context: "Amazon Ads US, 15 Nov to 26 Dec 2026",
    figure: { value: "6.45", label: "ROAS, 1 to 23 December" },
    facts: [
      { value: "15.51%", label: "ACoS, 1 to 23 December" },
      { value: "$4,909", label: "Ad sales in those 23 days" },
      { value: "$762", label: "Ad spend in those 23 days" },
      { value: "18.4%", label: "Of clicks became purchases" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "Titanium cutting boards are a competitive private label niche, and the fourth quarter raises the price of every click. A cheap click is tempting in that market, but it only helps if the shopper buys.",
        ],
      },
      {
        heading: "How I read the account",
        body: [
          "I compared 1 to 23 December with the other days in the same six-week window. On those other days, clicks cost about $0.70 and 4% became purchases. In December they cost $1.49 and 18% became purchases.",
          "Paying double for a click that is four times as likely to buy is a good trade. Ad cost per purchase fell from about $16.46 to $8.10.",
        ],
      },
      {
        heading: "What happened",
        body: [
          "December brought in 80% of the window’s ad sales on 62% of its spend. ROAS across all six weeks was 4.99, and 6.45 for the December stretch.",
          "The next step is to protect the targets behind those purchases and raise budget in small steps, checking that conversion holds once the holiday demand passes.",
        ],
      },
    ],
    bars: {
      title: "ACoS within the six weeks",
      rows: [
        { label: "Other days in the window", value: 38.6, display: "38.6%", tone: "cut" },
        { label: "1 to 23 December", value: 15.51, display: "15.51%", tone: "keep" },
      ],
    },
    images: [
      {
        src: "/work/titanium-ppc-december.webp", w: 1605, h: 590,
        alt: "Amazon Ads portfolio for a titanium cutting board, 1 to 23 December 2026: $761.57 cost, $4,908.97 sales, ROAS 6.45, ACoS 15.51%",
        caption: "1 to 23 December: $6.45 back for every ad dollar",
        detail: "94 purchases from 512 clicks. The line is daily ROAS, which peaks on 11 and 20 December.",
      },
      {
        src: "/work/titanium-ppc-full.webp", w: 1602, h: 595,
        alt: "Amazon Ads portfolio for a titanium cutting board, 15 November to 26 December 2026: $1,222.53 cost, $6,101.69 sales, ROAS 4.99, ACoS 20.04%",
        caption: "The full six weeks: 4.99 ROAS at 20.04% ACoS",
        detail: "$6,101.69 in ad sales from $1,222.53 of spend. Late November includes several days with no sales, which is what the December stretch is measured against.",
      },
    ],
    note: "December also carries holiday demand, so part of this improvement is seasonal. The figures for “other days” are the full window minus 1 to 23 December.",
  },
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
    slug: "uk-ppc-two-products",
    title: "£10K in UK ad sales, and why one product earns more",
    summary:
      "Two product portfolios in one UK ad account. The one with the lower conversion rate turned out to be the better investment.",
    area: "Advertising",
    context: "Amazon Ads UK, Feb to Dec 2026",
    figure: { value: "4.23", label: "ROAS across both products" },
    facts: [
      { value: "£10,040", label: "Ad sales" },
      { value: "£2,375", label: "Ad spend" },
      { value: "337", label: "Purchases" },
      { value: "23.65%", label: "Average ACoS" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "An account average hides its products. At 23.65% ACoS this account looks steady, but one product sits at 21% and the other at 37%.",
        ],
      },
      {
        heading: "How I read it",
        body: [
          "Conversion was not the reason. Magnetic blocks turned 11.5% of clicks into purchases, against 9.6% for the lead product.",
          "The gap came from price. Magnetic blocks paid £0.94 a click for about £22 per purchase. The lead product paid £0.65 for about £32.",
        ],
      },
      {
        heading: "What it means for the plan",
        body: [
          "The lead product earns the next increase in budget. Magnetic blocks need cheaper clicks through longer, more specific searches, or a bundle that raises order value. Cutting them for “poor conversion” would have fixed the wrong thing.",
        ],
      },
    ],
    bars: {
      title: "ROAS by product",
      rows: [
        { label: "Lead product", value: 4.72, display: "4.72", tone: "keep" },
        { label: "Magnetic blocks", value: 2.69, display: "2.69", tone: "watch" },
      ],
    },
    images: [
      {
        src: "/work/uk-ppc-portfolios.webp", w: 1595, h: 601,
        alt: "Amazon Ads UK portfolios: £2,374.60 cost, £10,039.96 sales, ROAS 4.23, ACoS 23.65%, with one portfolio name hidden",
        caption: "Two portfolios, £10,039.96 in lifetime ad sales",
        detail: "Blue is monthly spend and orange is ROAS. ROAS recovered from its low in May to its best level in September while spend held up, then eased into December. One product name is hidden for the client.",
      },
    ],
  },
  {
    slug: "account-health",
    title: "3,822 orders at a 0.26% defect rate",
    summary:
      "A mostly seller-fulfilled UK account with no late dispatches, no policy issues and every service target met.",
    area: "Operations",
    context: "Amazon UK, account health, 30 and 60 day windows",
    figure: { value: "0.26%", label: "order defect rate, target under 1%" },
    facts: [
      { value: "0", label: "Late dispatches in 1,397 orders" },
      { value: "99.9%", label: "Valid tracking rate" },
      { value: "99.38%", label: "On-time delivery" },
      { value: "0", label: "Open policy issues" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "When a seller ships its own orders, every label, scan and delivery date counts against the account. Miss the targets and Amazon can limit the listings or stop them selling, however good the ads are.",
        ],
      },
      {
        heading: "What keeps an account safe",
        body: [
          "Order defects come first. Ten of 3,822 seller-fulfilled orders had one in 60 days: a mix of negative feedback at 0.08% and A-to-z claims at 0.18%. The 357 orders fulfilled by Amazon had none.",
          "Shipping comes next. Dispatch on the promised day, use tracked services, and cancel nothing that can be shipped. Stock counts have to be right for that last one to hold.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "The account health rating is 536, well inside the healthy range, with zero listed under every policy category. The account is also enrolled in Amazon’s Account Health Assurance.",
          "A-to-z claims are the larger half of the small number that remains, so late or missing parcels are the place to improve next.",
        ],
      },
    ],
    bars: {
      title: "Order defect rate",
      rows: [
        { label: "Amazon’s limit", value: 1, display: "1%", tone: "plain" },
        { label: "Seller fulfilled", value: 0.26, display: "0.26%", tone: "keep" },
        { label: "Fulfilled by Amazon", value: 0, display: "0%", tone: "keep" },
      ],
    },
    images: [
      {
        src: "/work/account-health.webp", w: 1840, h: 920,
        alt: "Amazon Account Health page: 0.26% order defect rate, account health rating 536, no policy issues, 0% late dispatch, 99.9% valid tracking and 99.38% on-time delivery",
        caption: "Account Health: every target met",
        detail: "Customer service on the left, policy compliance in the middle and shipping on the right. Each figure sits beside the target Amazon sets for it.",
      },
    ],
  },
  {
    slug: "seller-feedback",
    title: "3,747 buyer ratings, with 93% at four or five stars",
    summary:
      "Lifetime seller feedback on two established accounts: 4.8 out of 5 in the USA and 4.7 out of 5 in the UK.",
    area: "Operations",
    context: "Amazon US and UK, lifetime seller feedback",
    figure: { value: "4.8 / 5", label: "USA account, 954 ratings" },
    facts: [
      { value: "4.7 / 5", label: "UK account, 2,793 ratings" },
      { value: "95%", label: "Four or five stars, USA" },
      { value: "93%", label: "Four or five stars, UK" },
    ],
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Seller feedback is about the seller, not the product. It feeds the order defect rate, one of the measures Amazon uses to judge account health, and shoppers can read it before they buy.",
        ],
      },
      {
        heading: "How I read it",
        body: [
          "The average matters less than the pattern in the low ratings. On the UK account, recent one-star comments were about parcels that did not arrive and one wrong item. That is a courier and packing problem, not a product problem, and each has its own fix.",
          "When Amazon fulfilled the order, delivery complaints can be struck through, because Amazon takes responsibility for them. Checking for those is a regular job.",
        ],
      },
      {
        heading: "How I protect it",
        body: [
          "Keep listing claims to what the product really does, answer buyer messages quickly, and treat each complaint as a fault to trace instead of a comment to argue with.",
        ],
      },
    ],
    bars: {
      title: "Five-star share",
      rows: [
        { label: "USA account", value: 86, display: "86%", tone: "keep" },
        { label: "UK account", value: 84, display: "84%", tone: "keep" },
      ],
    },
    images: [
      {
        src: "/work/seller-feedback-us.webp", w: 1000, h: 334,
        alt: "USA seller feedback: 4.8 out of 5 from 954 lifetime ratings, 86% five star",
        caption: "USA account: 4.8 out of 5 from 954 ratings",
        detail: "86% five star and 9% four star over the life of the account. Individual comments and order numbers are left out for buyer privacy.",
      },
      {
        src: "/work/seller-feedback-uk.webp", w: 1000, h: 334,
        alt: "UK seller feedback: 4.7 out of 5 from 2,793 lifetime ratings, 84% five star",
        caption: "UK account: 4.7 out of 5 from 2,793 ratings",
        detail: "84% five star, 9% four star and 4% one star. At this volume, a steady average says more than any single comment.",
      },
      {
        src: "/work/uk-seller-feedback.webp", w: 1735, h: 925,
        alt: "Amazon Feedback Manager for a newer UK account showing 5 out of 5 from 7 ratings, with order numbers hidden",
        caption: "A newer UK account: 5 out of 5 from its first 7 ratings",
        detail: "A small sample, and a clean start. Order numbers and product mentions are hidden.",
      },
    ],
    note: "These are lifetime ratings for each account, so they can include sales from before I worked on it.",
  },
  {
    slug: "us-store-second-half",
    title: "Lifting daily sales 42% from one quarter to the next",
    summary:
      "A US store went from about $216 a day in July to September to $307 a day from October to 26 December.",
    area: "Operations",
    context: "Amazon US, 1 Jul to 26 Dec 2026",
    figure: { value: "+42%", label: "average daily sales, quarter on quarter" },
    facts: [
      { value: "$46,601", label: "Sales since 1 July" },
      { value: "1,563", label: "Units ordered" },
      { value: "$26,737", label: "Sales since 1 October" },
      { value: "$32.06", label: "Per order item, Q4" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "This store was running behind its previous year. In that position the first job is to find out whether sales are still falling or have started to turn, because each calls for a different plan.",
        ],
      },
      {
        heading: "How I read it",
        body: [
          "I compared daily averages instead of totals, since the two periods have different lengths. Sales went from $216 to $307 a day, and units from 7.6 to 9.9.",
          "Sales per order item also moved up, so the recovery did not come from discounting alone.",
        ],
      },
      {
        heading: "Where it stands",
        body: [
          "The direction is right and the gap to last year is still open. The orange line, last year, stays above the teal line for most of the chart.",
          "Last year’s November peak was the biggest single difference. Closing it means having the deal, the stock and the ad budget for that week planned by early October.",
        ],
      },
    ],
    bars: {
      title: "Average sales per day",
      rows: [
        { label: "July to September", value: 215.92, display: "$216", tone: "plain" },
        { label: "1 October to 26 December", value: 307.32, display: "$307", tone: "keep" },
      ],
    },
    images: [
      {
        src: "/work/us-store-half-year.webp", w: 1596, h: 627,
        alt: "Seller Central sales dashboard, 1 July to 26 December 2026: $46,601.46 in sales and 1,563 units",
        caption: "Half a year on one screen: $46,601.46",
        detail: "1,496 order items and 1,563 units. The teal line is 2026 and the orange line is the same period of 2025.",
      },
      {
        src: "/work/us-store-q4.webp", w: 1596, h: 627,
        alt: "Seller Central sales dashboard, 1 October to 26 December 2026: $26,736.68 in sales and 862 units",
        caption: "Since 1 October: $26,736.68, or 57% of the half year",
        detail: "862 units at an average of $32.06 per order item. The tall orange peak is last year’s late-November event.",
      },
    ],
    note: "October to December includes holiday demand, which supports part of the rise.",
  },
  {
    slug: "uk-store-q4",
    title: "Running a UK store through £82,887 of peak season",
    summary:
      "6,290 order items in 87 days, at a £13 average. At that price, small costs decide whether the season makes money.",
    area: "Operations",
    context: "Amazon UK, 1 Oct to 26 Dec 2026",
    figure: { value: "£82,887", label: "sales in 87 days" },
    facts: [
      { value: "7,131", label: "Units ordered" },
      { value: "6,290", label: "Order items" },
      { value: "72", label: "Order items a day" },
      { value: "£13.18", label: "Average per order item" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "A £13 store lives on volume. Fees, storage and ad cost take a large share of each sale, and a few days out of stock are hard to win back.",
        ],
      },
      {
        heading: "How I read it",
        body: [
          "I split the season in two. October made £36,414 at about £1,175 a day. From November to 26 December the store made £46,473 at about £830 a day.",
          "The average order barely moved, at £13.28 and then £13.10. So the slowdown was in the number of orders, not in price. That points to traffic, stock and ad coverage before it points to discounts.",
        ],
      },
      {
        heading: "Where I would push next",
        body: [
          "Last year ran higher through November and December, so the late season is the opportunity. The plan is multi-packs to lift the £13 order, earlier stock for the best sellers, and ad budget held back in October for the weeks that need it.",
        ],
      },
    ],
    bars: {
      title: "Average sales per day",
      rows: [
        { label: "October", value: 1174.63, display: "£1,175", tone: "keep" },
        { label: "1 Nov to 26 Dec", value: 829.88, display: "£830", tone: "watch" },
      ],
    },
    images: [
      {
        src: "/work/uk-store-q4.webp", w: 1596, h: 626,
        alt: "Seller Central UK sales dashboard, 1 October to 26 December 2026: £82,886.86 in sales and 7,131 units",
        caption: "The full season: £82,886.86 from 7,131 units",
        detail: "The teal line is 2026 and the orange line is 2025. October kept pace with last year, then the lines separate in November.",
      },
      {
        src: "/work/uk-store-nov-dec.webp", w: 1597, h: 626,
        alt: "Seller Central UK sales dashboard, 1 November to 26 December 2026: £46,473.33 in sales and 3,987 units",
        caption: "November and December: £46,473.33 from 3,987 units",
        detail: "3,548 order items at £13.10 each. These sales are part of the £82,886.86 above.",
      },
    ],
  },
  {
    slug: "uk-launch-six-months",
    title: "From no sales history to £22,836 in six months",
    summary:
      "A young Amazon UK account with a 13.3% conversion rate, a 98.9% featured offer share and its best days in December.",
    area: "Listings",
    context: "Amazon UK and Europe, 26 Jun to 25 Dec 2026",
    figure: { value: "£22,836", label: "sales in six months" },
    facts: [
      { value: "794", label: "Units ordered" },
      { value: "13.3%", label: "Conversion rate" },
      { value: "98.9%", label: "Featured offer share" },
      { value: "£28.76", label: "Average sales per unit" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "A new account starts with no ranking, no reviews and no sales record. The comparison line for last year sits at zero, so everything on this chart had to be built.",
        ],
      },
      {
        heading: "What I watch on a new account",
        body: [
          "Conversion rate comes first. If visitors do not buy, more ads only make the problem more expensive. Here, 13.3% says the listing is doing its job.",
          "Featured offer share comes next. At 98.9%, almost every visitor saw this seller’s offer behind the buy button. Ads and organic traffic were not feeding someone else’s sale.",
        ],
      },
      {
        heading: "What happened",
        body: [
          "Daily sales were small and uneven in the summer, steadier by September and strongest in December, with a peak above £800 in one day.",
          "With conversion and the featured offer in place, traffic is what is left to grow. That makes it the right time to widen keyword coverage.",
        ],
      },
    ],
    images: [
      {
        src: "/work/uk-launch-dashboard.webp", w: 1775, h: 726,
        alt: "Seller Central UK home dashboard for the last six months: £22,836.14 in sales, 794 units, 13.3% conversion and 98.9% featured offer",
        caption: "Six months of a new account: £22,836.14 from 794 units",
        detail: "The dotted line at zero is the same period last year. Most orders shipped through FBA. The store name is left out for the client.",
      },
    ],
  },
  {
    slug: "us-ads-42-portfolios",
    title: "$0.33 clicks across 42 ad portfolios",
    summary:
      "A wide US catalog where the skill is not one brilliant campaign, but keeping dozens of small ones honest.",
    area: "Advertising",
    context: "Amazon Ads US, 1 Oct to 26 Dec 2026",
    figure: { value: "3.46", label: "ROAS across the account" },
    facts: [
      { value: "$9,339", label: "Ad sales" },
      { value: "$2,698", label: "Ad spend" },
      { value: "272", label: "Purchases" },
      { value: "$0.33", label: "Average cost per click" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: [
          "With 42 portfolios sharing under $2,700, most products get a few dollars a week. Waste hides easily, because no single campaign looks big enough to worry about.",
        ],
      },
      {
        heading: "How I read it",
        body: [
          "Clicks were cheap at $0.33 and ads were relevant enough for a 0.94% click rate. About 3.3% of clicks became purchases, so each purchase cost $9.92 in ads and brought in about $34.",
          "Traffic was not the limit. Conversion was, which makes the product page the first place to work and bids the second.",
        ],
      },
      {
        heading: "What it means for the plan",
        body: [
          "Group the portfolios by result: proven sellers get their own budget, products with clicks and no orders get a listing check, and the rest share a small test budget. At this cost per click, moving conversion from 3.3% to 4.5% would bring ACoS from 28.9% to about 21%.",
        ],
      },
    ],
    images: [
      {
        src: "/work/us-ads-42-portfolios.webp", w: 1555, h: 544,
        alt: "Amazon Ads US portfolio totals, 1 October to 26 December 2026: $2,698.42 cost, $9,338.70 sales, ROAS 3.46, ACoS 28.90%",
        caption: "42 portfolios: $9,338.70 in ad sales at 28.90% ACoS",
        detail: "Blue bars are daily impressions and the orange line is daily ROAS. Impressions fell from mid-November, while several of the best ROAS days came after that point.",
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
