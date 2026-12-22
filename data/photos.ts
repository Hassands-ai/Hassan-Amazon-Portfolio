/** Product scenes rendered for this site. Files live in public/photos. */
export const photo = (name: string) => `/photos/${name}.webp`;

const alts: Record<string, string> = {
  growth: "Rising bar chart with an arrow and stacks of gold coins",
  glitter: "Rolls of glitter fabric in pink, purple, gold, blue and red",
  organic: "Donut chart with a small slice pulled out, beside gold coins",
  board: "Titanium cutting boards with tomatoes, lemons and basil",
  rolls: "Stack of fabric rolls in nine colors",
  book: "Ocean word search puzzle books with colored pencils",
  warehouse: "Warehouse shelves filled with labelled cartons",
  shipping: "Labelled cartons moving along a conveyor",
  laptop_ai: "Laptop showing a demand forecasting dashboard",
  laptop_ads: "Laptop showing an Amazon Ads performance chart, beside cartons",
  jars: "Glass pantry jars with wooden lids",
  phone: "Three colored phone cases",
  oud: "Incense burner with rising smoke",
  serum: "Amber serum bottles and a cream jar",
  creator: "Phone on a ring light filming a cutting board",
  cartons: "Stacked cartons with one open box of products",
  gulf: "Incense burner, dates and perfume bottles",
  mugs: "Three insulated tumblers with handles",
  lamp: "Desk lamp over a stack of books",
  backpack: "Blue backpack with two water bottles",
  pallet: "Pallet stacked with labelled cartons",
  brand: "A private label product range: burner, serum, cutting board, tumbler, fabric, jar and cartons",
};
export const alt = (name: string) => alts[name] ?? "";
