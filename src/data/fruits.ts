/**
 * NATHSEVA TRADERS — Fresh Fruits Catalogue
 * -----------------------------------------
 * Easy-to-update product catalogue containing 18 fresh fruit varieties.
 * To add, reorder, or edit a variety, simply update an entry in FRUIT_CATALOGUE.
 * No prices or unverified claims are included—enquiries route directly to WhatsApp.
 */

export type FruitCategory =
  | "Mangoes"
  | "Orchard Fruits"
  | "Grapes"
  | "Apples"
  | "Citrus"
  | "Tropical"
  | "Melons";

export type FruitArtKey =
  | "alphonso-mango"
  | "kesar-mango"
  | "bhagwa-pomegranate"
  | "green-grapes"
  | "black-grapes"
  | "red-apple"
  | "green-apple"
  | "cavendish-banana"
  | "elaichi-banana"
  | "nagpur-orange"
  | "sweet-lime"
  | "watermelon"
  | "muskmelon"
  | "pink-guava"
  | "custard-apple"
  | "papaya"
  | "pineapple"
  | "dragon-fruit";

export interface FruitVariety {
  id: string;
  name: string;
  regionalTag: string;
  category: FruitCategory;
  seasonality: string;
  tradeFormat: string;
  description: string;
  artKey: FruitArtKey;
  highlightHex: string;
  surfaceTint: string;
  featuredInHero?: boolean;
}

export const FRUIT_CATEGORIES: Array<"All" | FruitCategory> = [
  "All",
  "Mangoes",
  "Orchard Fruits",
  "Grapes",
  "Apples",
  "Citrus",
  "Tropical",
  "Melons",
];

export const FRUIT_CATALOGUE: FruitVariety[] = [
  {
    id: "alphonso-mango",
    name: "Alphonso Mango",
    regionalTag: "Konkan & Deccan Belt",
    category: "Mangoes",
    seasonality: "Summer Harvest",
    tradeFormat: "Retail & Bulk Crates",
    description:
      "Rich golden saffron skin with aromatic, fiberless pulp sorted carefully for freshness and uniform sizing.",
    artKey: "alphonso-mango",
    highlightHex: "#F59E0B",
    surfaceTint: "#FEF7E6",
    featuredInHero: true,
  },
  {
    id: "kesar-mango",
    name: "Kesar Mango",
    regionalTag: "Maharashtra & Gujarat",
    category: "Mangoes",
    seasonality: "Summer Harvest",
    tradeFormat: "Retail & Wholesale Boxes",
    description:
      "Fragrant, sweet golden-orange mangoes prized for vibrant color, smooth texture, and balanced sweetness.",
    artKey: "kesar-mango",
    highlightHex: "#EA580C",
    surfaceTint: "#FFF5EB",
  },
  {
    id: "bhagwa-pomegranate",
    name: "Bhagwa Pomegranate",
    regionalTag: "Ahilyanagar & Solapur",
    category: "Orchard Fruits",
    seasonality: "Year-Round Harvest",
    tradeFormat: "Graded Crates & Loose",
    description:
      "Deep glossy crimson rind packed with sweet, ruby-red soft arils sourced directly from local Maharashtra orchards.",
    artKey: "bhagwa-pomegranate",
    highlightHex: "#BE123C",
    surfaceTint: "#FDF2F4",
    featuredInHero: true,
  },
  {
    id: "nashik-green-grapes",
    name: "Nashik Green Grapes",
    regionalTag: "Nashik Valley",
    category: "Grapes",
    seasonality: "Winter to Spring",
    tradeFormat: "Punnet & Carton Supply",
    description:
      "Crisp, juicy seedless green clusters with natural bloom and refreshing sweetness.",
    artKey: "green-grapes",
    highlightHex: "#65A30D",
    surfaceTint: "#F5F9EC",
    featuredInHero: true,
  },
  {
    id: "black-seedless-grapes",
    name: "Black Seedless Grapes",
    regionalTag: "Maharashtra Vineyards",
    category: "Grapes",
    seasonality: "Winter to Spring",
    tradeFormat: "Punnet & Carton Supply",
    description:
      "Plump, deep indigo-purple seedless berries offering rich natural sweetness and firm crunch.",
    artKey: "black-grapes",
    highlightHex: "#6D28D9",
    surfaceTint: "#F5F3FB",
  },
  {
    id: "kashmiri-red-apple",
    name: "Kashmiri Red Apple",
    regionalTag: "Himalayan Orchards",
    category: "Apples",
    seasonality: "Autumn to Winter",
    tradeFormat: "Tray-Packed Cartons",
    description:
      "Glossy ruby-red apples with crisp white flesh, balanced tart-sweet flavor, and firm crunch.",
    artKey: "red-apple",
    highlightHex: "#DC2626",
    surfaceTint: "#FEF2F2",
    featuredInHero: true,
  },
  {
    id: "green-apple",
    name: "Granny Smith Green Apple",
    regionalTag: "Cool Orchard Selection",
    category: "Apples",
    seasonality: "Seasonal Arrival",
    tradeFormat: "Tray-Packed Cartons",
    description:
      "Bright emerald skin with invigorating crisp acidity and firm texture ideal for fresh eating and juicing.",
    artKey: "green-apple",
    highlightHex: "#16A34A",
    surfaceTint: "#F0FAF3",
  },
  {
    id: "cavendish-banana",
    name: "Cavendish Banana",
    regionalTag: "Jalgaon & Deccan Farms",
    category: "Tropical",
    seasonality: "Year-Round Supply",
    tradeFormat: "Hands & Wholesale Lots",
    description:
      "Clean, uniformly curved golden bananas harvested at ideal maturity for creamy sweetness.",
    artKey: "cavendish-banana",
    highlightHex: "#EAB308",
    surfaceTint: "#FEFCE8",
    featuredInHero: true,
  },
  {
    id: "elaichi-banana",
    name: "Elaichi (Yelakki) Banana",
    regionalTag: "Western India Farms",
    category: "Tropical",
    seasonality: "Year-Round Supply",
    tradeFormat: "Bunches & Retail Packs",
    description:
      "Petite, thin-skinned sweet bananas loved for their delicate honeyed aroma and tender bite.",
    artKey: "elaichi-banana",
    highlightHex: "#CA8A04",
    surfaceTint: "#FDF9E7",
  },
  {
    id: "nagpur-orange",
    name: "Nagpur Orange",
    regionalTag: "Vidarbha Citrus Belt",
    category: "Citrus",
    seasonality: "Winter & Monsoon Crop",
    tradeFormat: "Sorted Crates & Bags",
    description:
      "Easy-to-peel fragrant mandarins bursting with bright sweet-tangy juice segments.",
    artKey: "nagpur-orange",
    highlightHex: "#EA580C",
    surfaceTint: "#FFF4EC",
    featuredInHero: true,
  },
  {
    id: "sweet-lime-mosambi",
    name: "Sweet Lime (Mosambi)",
    regionalTag: "Marathwada & Ahilyanagar",
    category: "Citrus",
    seasonality: "Year-Round Crop",
    tradeFormat: "Bulk Bags & Crates",
    description:
      "Mild, refreshing citrus valued for high juice yield and gentle, soothing sweetness.",
    artKey: "sweet-lime",
    highlightHex: "#84CC16",
    surfaceTint: "#F6FAEB",
  },
  {
    id: "crimson-watermelon",
    name: "Crimson Watermelon",
    regionalTag: "Riverbank & Deccan Farms",
    category: "Melons",
    seasonality: "Spring & Summer",
    tradeFormat: "Whole Fruit Lots",
    description:
      "Deep striped green rind enclosing crisp, hydrating ruby-red flesh.",
    artKey: "watermelon",
    highlightHex: "#E11D48",
    surfaceTint: "#FDF2F5",
  },
  {
    id: "golden-muskmelon",
    name: "Golden Muskmelon",
    regionalTag: "Maharashtra Plains",
    category: "Melons",
    seasonality: "Summer Harvest",
    tradeFormat: "Crate & Loose Lots",
    description:
      "Fragrant netted golden rind with sweet, tender salmon-orange flesh.",
    artKey: "muskmelon",
    highlightHex: "#D97706",
    surfaceTint: "#FEF6E9",
  },
  {
    id: "pink-guava",
    name: "Pink Guava",
    regionalTag: "Ahilyanagar Orchards",
    category: "Orchard Fruits",
    seasonality: "Winter & Post-Monsoon",
    tradeFormat: "Cushioned Crates",
    description:
      "Aromatic green-gold skin with soft rose-pink interior, rich natural flavor, and fresh orchard fragrance.",
    artKey: "pink-guava",
    highlightHex: "#EC4899",
    surfaceTint: "#FDF2F8",
  },
  {
    id: "custard-apple-sitaphal",
    name: "Custard Apple (Sitaphal)",
    regionalTag: "Deccan Plateau",
    category: "Orchard Fruits",
    seasonality: "Autumn Harvest",
    tradeFormat: "Ventilated Boxes",
    description:
      "Creamy, fragrant segmented white pulp prized across Maharashtra markets during the cool season.",
    artKey: "custard-apple",
    highlightHex: "#15803D",
    surfaceTint: "#F1F9F3",
  },
  {
    id: "red-lady-papaya",
    name: "Red Lady Papaya",
    regionalTag: "Maharashtra & South Farms",
    category: "Tropical",
    seasonality: "Year-Round Harvest",
    tradeFormat: "Wrapped Bulk Crates",
    description:
      "Smooth golden-green skin with vibrant coral-red flesh, mild aroma, and naturally sweet finish.",
    artKey: "papaya",
    highlightHex: "#F97316",
    surfaceTint: "#FFF5EE",
  },
  {
    id: "golden-pineapple",
    name: "Golden Pineapple",
    regionalTag: "Coastal Tropical Belt",
    category: "Tropical",
    seasonality: "Year-Round Arrival",
    tradeFormat: "Loose & Crate Supply",
    description:
      "Crown-topped golden pineapples with bright juicy yellow flesh and crisp tropical tang.",
    artKey: "pineapple",
    highlightHex: "#D97706",
    surfaceTint: "#FEF8E8",
  },
  {
    id: "dragon-fruit",
    name: "Pink Dragon Fruit",
    regionalTag: "Western India Farms",
    category: "Orchard Fruits",
    seasonality: "Monsoon to Autumn",
    tradeFormat: "Tray-Packed Cartons",
    description:
      "Vibrant magenta scales with refreshing speckled flesh sourced from modern regional orchards.",
    artKey: "dragon-fruit",
    highlightHex: "#DB2777",
    surfaceTint: "#FDF2F7",
  },
];
