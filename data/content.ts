import { BadgeCheck, BarChart3, Boxes, ClipboardList, FileSpreadsheet, FileText, Handshake, Lightbulb, Megaphone, Rocket, Search, ShieldCheck, Sparkles, Store, TrendingUp } from "lucide-react";

export const services = [
  { icon: Search, tone: "or", name: "Product hunting and gap finding", text: "Finding products with real demand, weak competition and a gap that current sellers have left open.", get: ["Helium 10 demand and rival scorecard", "Trend, price and review gap check", "A clear yes or no on each idea"] },
  { icon: Handshake, tone: "co", name: "Alibaba and 1688 sourcing", text: "Finding factories on Alibaba and 1688, comparing quotes and working out the true landed cost before you order.", get: ["Supplier shortlist and quotes", "Landed cost and margin sheet", "Sample and first order plan"] },
  { icon: Lightbulb, tone: "vi", name: "Product development", text: "Turning complaints about rival products into a better version of your own, with a clear brief for the factory.", get: ["Review complaint analysis", "Specification and packaging brief", "Sample checks and changes"] },
  { icon: BadgeCheck, tone: "gr", name: "Private, white and micro label", text: "Choosing the model that fits your budget, then building the brand around it.", get: ["Model and budget comparison", "First order size", "Brand and packaging direction"] },
  { icon: FileText, tone: "cy", name: "Listing creation and SEO", text: "Titles, bullets, backend keywords and A+ Content based on how shoppers search.", get: ["Keyword map by intent", "Copy ready to upload", "Image and A+ brief"] },
  { icon: Rocket, tone: "", name: "Product launch", text: "The first eight weeks planned around stock, reviews and keyword rank.", get: ["Launch keyword list", "Weekly budget plan", "Stock matched to ad spend"] },
  { icon: Megaphone, tone: "gr", name: "Amazon PPC", text: "Campaign structure, bids, budgets and negatives across every Sponsored ad type.", get: ["Search term review and negative list", "Research and scaling campaigns", "Break-even ACoS for each product"] },
  { icon: Boxes, tone: "co", name: "FBA and inventory", text: "Shipments, restock plans and aged stock handled before fees build up.", get: ["Restock plan in full cases", "Shipment tracking", "Aged stock action list"] },
  { icon: FileSpreadsheet, tone: "cy", name: "Catalog and flat files", text: "Bulk uploads and variation fixes that Amazon accepts.", get: ["Parent and child variations", "Bulk updates", "Suppressed listing recovery"] },
  { icon: BarChart3, tone: "vi", name: "Data science for sellers", text: "Demand forecasts, SKU profit and test results worked out in Python, explained in plain language.", get: ["Demand and restock forecast", "SKU profitability", "Power BI dashboards"] },
  { icon: Sparkles, tone: "", name: "Multi-channel expansion", text: "Taking a product that works on Amazon to Walmart, eBay, Noon, Shopify, TikTok Shop and Temu.", get: ["Channel fit check", "Listings adapted per platform", "Price and stock control"] },
  { icon: Store, tone: "or", name: "Full account management", text: "Ads, listings, stock, account health and reporting handled together, week after week.", get: ["Weekly report and next steps", "Account health checks", "One person who knows the account"] },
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
  { q: "Private label, white label or micro private label: which one suits me?", a: "It depends on your budget and how different the product needs to be. White label is quickest, because you brand something the factory already makes. Micro private label starts with a small order to test demand. Full private label costs more and gives you a product that is hard to copy. I can compare all three for your product idea." },
  { q: "Can you build a private label brand from zero?", a: "Yes. I can take it from product hunting and supplier sourcing to the listing, launch and PPC. If you already have a product, we start at the stage you are in." },
  { q: "Which marketplaces do you work on?", a: "Amazon is my main channel. I also work hands-on with Walmart, eBay, Noon, Shopify, TikTok Shop and Temu. I currently manage 15+ accounts across the USA, UK, Europe, UAE and Saudi Arabia." },
  { q: "How do we start?", a: "Send me a product or store link on WhatsApp or through the contact form, with one sentence about the problem. I will look at it and tell you what I would check first." },
  { q: "Do you need my Amazon password?", a: "No. You invite me as a user in Seller Central and choose what I can see and change. You can remove that access whenever you like." },
  { q: "How do you decide if ads are working?", a: "I compare ACoS with the break-even point of each product, and look at TACoS to see what ads cost against total sales. A single ACoS target for a whole account hides good and bad products." },
  { q: "Can I hire you for one task?", a: "Yes. A listing rewrite, a PPC audit or a product research report can each be done on its own. Ongoing account management is also available." },
  { q: "Where are you based?", a: "Lahore, Pakistan (UTC+5). I work remotely with clients worldwide, and on-site in Lahore." },
];
