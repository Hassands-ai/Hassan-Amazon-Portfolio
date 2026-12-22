import { BarChart3, Boxes, ClipboardList, FileSpreadsheet, FileText, Handshake, Megaphone, Rocket, Search, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

export const services = [
  { icon: Search, tone: "", name: "Product hunting", text: "Finding private label products with real demand, weak competition and room for profit.", get: ["Helium 10 demand and rival scorecard", "Trend and review gap check", "A clear yes or no on each idea"] },
  { icon: Handshake, tone: "gr", name: "Supplier sourcing", text: "Finding suppliers, comparing quotes and working out the true landed cost before you order.", get: ["Supplier shortlist and quotes", "Landed cost and margin sheet", "Sample and first order plan"] },
  { icon: FileText, tone: "cy", name: "Listing creation and SEO", text: "Titles, bullets, backend keywords and A+ Content based on how shoppers search.", get: ["Keyword map by intent", "Copy ready to upload", "Image and A+ brief"] },
  { icon: Rocket, tone: "vi", name: "Product launch", text: "The first eight weeks planned around stock, reviews and keyword rank.", get: ["Launch keyword list", "Weekly budget plan", "Stock matched to ad spend"] },
  { icon: Megaphone, tone: "or", name: "Amazon PPC", text: "Campaign structure, bids, budgets and negatives across every Sponsored ad type.", get: ["Search term review and negative list", "Research and scaling campaigns", "Break-even ACoS for each product"] },
  { icon: Boxes, tone: "gr", name: "FBA and inventory", text: "Shipments, restock plans and aged stock handled before fees build up.", get: ["Restock plan in full cases", "Shipment tracking", "Aged stock action list"] },
  { icon: FileSpreadsheet, tone: "or", name: "Catalog and flat files", text: "Bulk uploads and variation fixes that Amazon accepts.", get: ["Parent and child variations", "Bulk updates", "Suppressed listing recovery"] },
  { icon: BarChart3, tone: "vi", name: "Data science for sellers", text: "Demand forecasts, SKU profit and test results worked out in Python, explained in plain language.", get: ["Demand and restock forecast", "SKU profitability", "Power BI dashboards"] },
  { icon: Sparkles, tone: "cy", name: "Multi-channel expansion", text: "Taking a product that works on Amazon to Walmart, eBay, TikTok Shop and Temu.", get: ["Channel fit check", "Listings adapted per platform", "Price and stock control"] },
];

export const journey = [
  { step: "Hunt", photo: "board", title: "Find a product worth your money", text: "Every idea gets one scorecard: demand, price, reviews and how many new sellers are breaking in. Weak ideas stop here, before they cost you stock.", points: ["Helium 10 Xray and Cerebro", "Google Trends and seasonality", "Review gap and price check"], proof: "Titanium boards: $40 average price, 3 of the top 10 under 75 reviews", href: "/case-studies/titanium-vs-burger-press" },
  { step: "Source", photo: "pallet", title: "Get the cost right before you order", text: "I shortlist suppliers, compare quotes and add freight, duty and fees, so you know the profit per unit before you pay a deposit.", points: ["Supplier shortlist and quotes", "Full landed cost", "First order sized to demand"], proof: "Restock planned by the case: 2,220 units across 15 SKUs", href: "/case-studies/aged-inventory" },
  { step: "List", photo: "serum", title: "Build a listing that ranks and convinces", text: "Keywords are mapped by what the shopper wants, then placed in the title, bullets and backend. Images and A+ answer the doubts that stop a sale.", points: ["Keyword map by intent", "Titles, bullets, A+ brief", "Clean variations by flat file"], proof: "28 color and size variations accepted with zero errors", href: "/case-studies/color-size-variations" },
  { step: "Launch", photo: "laptop_ads", title: "Launch with ads that learn fast", text: "Research campaigns find the terms that sell. Winners move to exact match, and wasted clicks are cut every week.", points: ["Research and scaling campaigns", "Negatives from real search terms", "Break-even ACoS per product"], proof: "$483K in ad sales at 16.92% ACoS", href: "/case-studies/amazon-ads-483k" },
  { step: "Scale", photo: "growth", title: "Scale with data science, not guesswork", text: "I forecast demand, check which SKUs truly make money and test changes properly, so growth does not end in a stockout or a loss.", points: ["Demand forecasting in Python", "Profit by SKU", "A/B tests checked for luck"], proof: "7.72% TACoS, with 79% of sales organic", href: "/case-studies/acos-vs-tacos" },
];

export const steps = [
  { icon: Search, tone: "", name: "Audit", text: "I read your reports, listings and stock levels, and list the problems by what they cost you." },
  { icon: ClipboardList, tone: "or", name: "Plan", text: "You get a short written plan: what changes first, what it needs and how we will judge it." },
  { icon: Rocket, tone: "vi", name: "Execute", text: "I make the changes in small batches, so we can see what each one did." },
  { icon: TrendingUp, tone: "gr", name: "Improve", text: "You see the numbers, what I learned from them and the next step." },
];

export const principles = [
  { icon: Search, tone: "", name: "Research before spend", text: "Keywords, competitors and margin come first. Budget comes after." },
  { icon: BarChart3, tone: "cy", name: "Decide with data", text: "A search term with clicks and no orders gets cut, however relevant it looks." },
  { icon: Boxes, tone: "or", name: "See the whole account", text: "Price, images and stock often explain a bad ad result, so I check them too." },
  { icon: ShieldCheck, tone: "gr", name: "Keep it confidential", text: "Client names, product codes and account details stay private." },
];

export const faqs = [
  { q: "Can you build a private label brand from zero?", a: "Yes. I can take it from product hunting and supplier sourcing to the listing, launch and PPC. If you already have a product, we start at the stage you are in." },
  { q: "Which marketplaces do you work on?", a: "Amazon is my main channel. I have also worked on Walmart, eBay, TikTok Shop and Temu. For Noon and Shopify I can share a launch plan, which you can read on the Marketplaces page." },
  { q: "How do we start?", a: "Send me a product or store link on WhatsApp or through the contact form, with one sentence about the problem. I will look at it and tell you what I would check first." },
  { q: "Do you need my Amazon password?", a: "No. You invite me as a user in Seller Central and choose what I can see and change. You can remove that access whenever you like." },
  { q: "How do you decide if ads are working?", a: "I compare ACoS with the break-even point of each product, and look at TACoS to see what ads cost against total sales. A single ACoS target for a whole account hides good and bad products." },
  { q: "Can I hire you for one task?", a: "Yes. A listing rewrite, a PPC audit or a product research report can each be done on its own. Ongoing account management is also available." },
  { q: "Where are you based?", a: "Lahore, Pakistan (UTC+5). I work remotely with clients worldwide, and on-site in Lahore." },
];
