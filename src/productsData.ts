export type ProductItem = {
  slug: string;
  name: string;
  category: string;
  image: string;
  description: string;
  specs: [string, string][];
};

export type CollectionItem = {
  slug: string;
  name: string;
  detail: string;
  image: string;
  category: string;
};

type RawRow = {
  name: string;
  size: string;
  area?: string;
  planks?: string;
  image?: string;
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const interiorImages = [
  "/assets/product-1.jpg",
  "/assets/product-2.jpg",
  "/assets/product-3.jpg",
  "/assets/product-4.jpg",
  "/assets/product-5.jpg",
  "/assets/interior-light.jpg",
  "/assets/interior-dark.jpg",
];

function buildCategoryProducts(
  category: string,
  prefix: string,
  rows: RawRow[],
  areaLabel: "Area Per Box (sq.ft.)" | "Area Per Plank (sq.ft.)",
  defaultImages: string[],
  descriptionTemplate: (row: RawRow) => string,
): ProductItem[] {
  return rows.map((row, idx) => {
    const specs: [string, string][] = [
      ["Collection", category],
      ["Size (L×B×TH)", row.size],
    ];
    if (row.area) {
      specs.push([areaLabel, row.area]);
    }
    if (row.planks) {
      specs.push(["Planks Per Box", row.planks]);
    }
    return {
      slug: slugify(`${prefix}-${row.name}`),
      name: row.name,
      category,
      image: row.image ?? defaultImages[idx % defaultImages.length],
      description: descriptionTemplate(row),
      specs,
    };
  });
}

const woodNArtRows: RawRow[] = [
  { name: "Oak Wheat Colour", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "Oak Caramel Colour", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "Oak Brown Colour", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "Kaya Kuku", size: "1800 × 178 × 15/3 mm", area: "21.44", planks: "6" },
  { name: "Oak Carbonised Light", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "Oak Carbonised Dark", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "Oak Fired", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "Oak Snow White (Polar)", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "American Walnut", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "Oak Pearl White", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "European Oak Natural", size: "1900 × 152 × 15/3 mm", area: "18.652", planks: "6" },
  { name: "European Oak Tobacco", size: "1900 × 150 × 15/3 mm", area: "18.652", planks: "6" },
  { name: "European Oak Retro White", size: "1900 × 152 × 15/3 mm", area: "18.652", planks: "6" },
  { name: "European Oak Castle Grey", size: "1900 × 152 × 15/3 mm", area: "18.652", planks: "6" },
  { name: "European Oak Dark Chocolate", size: "1900 × 152 × 15/3 mm", area: "18.652", planks: "6" },
  { name: "American Walnut (Click)", size: "1900 × 150 × 15/3 mm", area: "18.406", planks: "6" },
  { name: "Merbau-New (Click)", size: "1820 × 150 × 15/3 mm", area: "17.631", planks: "6" },
  { name: "Burma Teak (T & G)", size: "1210 × 150 × 14/3 mm", area: "23.44", planks: "12" },
];

const herringboneRows: RawRow[] = [
  { name: "Oak Natural", size: "600 × 90 × 14/3 mm", area: "11.62", planks: "20" },
  { name: "Oak Grey", size: "600 × 90 × 14/3 mm", area: "11.62", planks: "20" },
  { name: "Oak Brown", size: "600 × 90 × 14/3 mm", area: "11.62", planks: "20" },
  { name: "Oak Skagen", size: "600 × 90 × 14/3 mm", area: "11.62", planks: "20" },
  { name: "American Walnut", size: "600 × 90 × 14/3 mm", area: "11.62", planks: "20" },
  { name: "Burma Teak", size: "600 × 90 × 14/3 mm", area: "11.62", planks: "20" },
  { name: "Oak Pearl White", size: "600 × 90 × 14/3 mm", area: "11.62", planks: "20" },
];

const chevronRows: RawRow[] = [
  { name: "Oak English Grey", size: "660 × 92 × 14/3 mm", area: "13.072", planks: "20" },
  { name: "Oak Snow White", size: "660 × 92 × 14/3 mm", area: "13.072", planks: "20" },
  { name: "Oak Dark Carbonised", size: "660 × 92 × 14/3 mm", area: "13.072", planks: "20" },
  { name: "American Walnut", size: "660 × 92 × 14/3 mm", area: "13.072", planks: "20" },
  { name: "Burma Teak", size: "660 × 92 × 14/3 mm", area: "13.072", planks: "20" },
  { name: "Oak Natural", size: "660 × 92 × 14/3 mm", area: "13.072", planks: "20" },
];

const barnWoodRows: RawRow[] = [
  { name: "Oak Grey", size: "1830 × 180 × 14/2.5 mm", area: "21.274", planks: "6" },
  { name: "Oak Brown", size: "1880 × 180 × 14/2.5 mm", area: "21.855", planks: "6" },
  { name: "Oak Caramel", size: "1880 × 180 × 14/2.5 mm", area: "21.855", planks: "6" },
  { name: "Oak Coffee Grey", size: "1880 × 180 × 14/2.5 mm", area: "21.855", planks: "6" },
];

const ashwoodRows: RawRow[] = [
  { name: "ASH-1 Oslo (BI Luxury)", size: "1910 × 192 × 15/3 mm", area: "23.684", planks: "6" },
  { name: "ASH-2 Casa Blanca (Light Cream)", size: "1910 × 192 × 15/3 mm", area: "23.684", planks: "6" },
  { name: "ASH-3 Tokyo (Grey)", size: "1910 × 192 × 15/3 mm", area: "23.684", planks: "6" },
  { name: "ASH-4 Monte Carlo (Coffee Grey)", size: "1910 × 192 × 15/3 mm", area: "23.684", planks: "6" },
  { name: "ASH-5 Norway (Light Carbo)", size: "1910 × 192 × 15/3 mm", area: "23.684", planks: "6" },
  { name: "ASH-6 London (Dark Carbo)", size: "1910 × 192 × 15/3 mm", area: "23.684", planks: "6" },
];

const hardwoodRows: RawRow[] = [
  { name: "Oak Natural", size: "18 × 125 × 400–1200 mm", area: "19.40 sq.ft.", planks: "12" },
  { name: "Oak Brown", size: "18 × 125 × 400–1200 mm", area: "19.40 sq.ft.", planks: "12" },
  { name: "Oak Caramel", size: "18 × 125 × 400–1200 mm", area: "19.40 sq.ft.", planks: "12" },
  { name: "Oak Wheat Color", size: "18 × 125 × 400–1200 mm", area: "19.40 sq.ft.", planks: "12" },
  { name: "Oak Coffee", size: "18 × 125 × 400–1200 mm", area: "19.40 sq.ft.", planks: "12" },
  { name: "American Walnut (Nature Color)", size: "18 × 125 × 400–1200 mm", area: "19.40 sq.ft.", planks: "12" },
  { name: "Africa Teak", size: "18 × 125 × 400–1200 mm", area: "19.40 sq.ft.", planks: "12" },
  { name: "Asian Walnut", size: "18 × 125 × 400–1200 mm", area: "19.40 sq.ft.", planks: "12" },
];

const threeStripRows: RawRow[] = [
  { name: "American Walnut, 3 Strips", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "Oak Natural, 3 Strips", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
  { name: "Merbau, 3 Strips", size: "1900 × 190 × 15/3 mm", area: "23.32", planks: "6" },
];

const parquetRows: RawRow[] = [
  { name: "Intrecci – Oak Brown", size: "600 × 600 × 15/1.2 mm", area: "23.32", planks: "6" },
  { name: "Flash – Oak Light Grey", size: "600 × 600 × 15/1.2 mm", area: "23.32", planks: "6" },
  { name: "Diamante Chic – American Walnut", size: "600 × 600 × 15/1.2 mm", area: "23.32", planks: "6" },
  { name: "Diamante 2 Colour (Light & Dark Colour)", size: "600 × 600 × 15/1.2 mm", area: "23.32", planks: "6" },
  { name: "Asolo – Oak Stain Walnut", size: "600 × 600 × 15/1.2 mm", area: "23.32", planks: "6" },
  { name: "Teak Colour", size: "600 × 600 × 15/1.2 mm", area: "23.32", planks: "6" },
  { name: "Blooming – Oak Natural", size: "600 × 600 × 15/1.2 mm", area: "16.818", planks: "6" },
  { name: "Morisco – Oak Skagen", size: "299.9 × 239.8 × 15/1.2 mm", area: "17.68", planks: "40" },
  { name: "Silhouette – American Walnut", size: "600 × 600 × 15/1.2 mm", area: "21.546", planks: "6" },
  { name: "Braided – Oak Caramel", size: "600 × 600 × 15/1.2 mm", area: "23.32", planks: "6" },
  { name: "Matita – American Walnut Plain", size: "900 × 125 × 15/1.2 mm", area: "22.805", planks: "20" },
  { name: "Matita – American Walnut With Brass", size: "900 × 125 × 15/1.2 mm", area: "22.805", planks: "20" },
  { name: "Matita – American Walnut With Brass & Black Stone", size: "900 × 125 × 15/1.2 mm", area: "22.805", planks: "20" },
  { name: "Matita – Oak Natural Plain", size: "900 × 125 × 15/1.2 mm", area: "22.805", planks: "20" },
  { name: "Matita – Oak Natural With Brass", size: "900 × 125 × 15/1.2 mm", area: "22.805", planks: "20" },
  { name: "Matita – Oak Natural With Brass & Black Stone", size: "900 × 125 × 15/1.2 mm", area: "22.805", planks: "20" },
  { name: "Azalea Flower – American Walnut Plain", size: "300 × 519.62 × 15/1.2 mm" },
  { name: "Azalea Flower – American Walnut With Brass", size: "300 × 519.62 × 15/1.2 mm" },
  { name: "Azalea Flower – American Walnut With Brass & White Stone", size: "300 × 519.62 × 15/1.2 mm" },
  { name: "Azalea Flower – American Walnut With Brass & Black Stone", size: "300 × 519.62 × 15/1.2 mm" },
  { name: "PH 109", size: "450 × 450 × 15/1.2 mm", area: "21.79", planks: "10" },
  { name: "PH 1109", size: "450 × 450 × 15/1.2 mm", area: "17.432", planks: "8" },
  { name: "Oak Smoked", size: "600 × 600 × 15/3 mm", area: "23.25", planks: "6" },
  { name: "Oak Grey", size: "600 × 600 × 15/3 mm", area: "23.25", planks: "6" },
  { name: "Oak Caramel", size: "600 × 600 × 15/3 mm", area: "23.25", planks: "6" },
  { name: "Oak Pearl White", size: "600 × 600 × 15/3 mm", area: "23.25", planks: "6" },
  { name: "Oak Snow White", size: "600 × 600 × 15/3 mm", area: "23.25", planks: "6" },
  { name: "Oak Natural", size: "600 × 600 × 15/3 mm", area: "23.25", planks: "6" },
  { name: "Oak English Grey", size: "600 × 600 × 15/3 mm", area: "23.25", planks: "6" },
  { name: "American Walnut", size: "600 × 600 × 15/3 mm", area: "23.25", planks: "6" },
];

const metalCladdingRows: RawRow[] = [
  { name: "Metal Fluted Cladding Teak Colour", size: "5800 × 354 × 16 mm", area: "22.85" },
  { name: "Metal Fluted Cladding Dark Teak Colour", size: "5800 × 354 × 16 mm", area: "22.85" },
  { name: "Metal Fluted Cladding Walnut Colour", size: "5800 × 354 × 16 mm", area: "22.85" },
  { name: "Metal Plain Cladding Teak Colour", size: "5800 × 360 × 16 mm", area: "23.24" },
  { name: "Metal Plain Cladding Dark Teak Colour", size: "5800 × 360 × 16 mm", area: "23.24" },
  { name: "Metal Plain Cladding Walnut Colour", size: "5800 × 360 × 16 mm", area: "23.24" },
  { name: "WPC Plain Cladding (Dark Brown / Teak / Antique / Silver Grey)", size: "2900 × 150 × 21 mm", area: "4.682" },
  { name: "WPC Fluted Cladding (Antique / Dark Grey / IPE / Maple / Teak)", size: "2900 × 227 × 24 mm", area: "7.1" },
  { name: "Bamboo Cladding", size: "1860 × 140 × 12 mm", area: "2.803" },
];

const exteriorDeckingRows: RawRow[] = [
  { name: "Bamboo Decking", size: "1860 × 140 × 18 mm", area: "2.803" },
  { name: "IPE Decking", size: "19/20 × 70/90/100/120/140/145 mm", area: "Random Length" },
  { name: "WPC Decking (Teak / Brown Ash / IPE / Coffee / Walnut / Burma Teak / Golden Teak / Silver Grey)", size: "2900 × 140 × 22 mm", area: "4.38" },
  { name: "IPE Tile", size: "290 × 290 × 16 mm", area: "1 Tile" },
  { name: "Thermo Ash Decking", size: "20 × 118/120/140 mm / 21 × 145 mm", area: "Random Length" },
  { name: "Thermo Pine Decking", size: "26 × 140 mm", area: "Random Length" },
  { name: "Yellow Balau Decking", size: "19 × 90 mm", area: "3–6 Feet Random Length" },
  { name: "Itauba Decking", size: "21 × 900 mm", area: "3–6 Feet Random Length" },
];

export const products: ProductItem[] = [
  ...buildCategoryProducts(
    "Wood N Art Collection",
    "wood-n-art",
    woodNArtRows,
    "Area Per Box (sq.ft.)",
    interiorImages,
    (r) => `${r.name} from the Wood N Art Collection (${r.size}), crafted for refined residential and hospitality interiors.`,
  ),
  ...buildCategoryProducts(
    "Herringbone Collection",
    "herringbone",
    herringboneRows,
    "Area Per Box (sq.ft.)",
    interiorImages,
    (r) => `${r.name} engineered herringbone planks (${r.size}) for classic geometric floor layouts.`,
  ),
  ...buildCategoryProducts(
    "Chevron Collection",
    "chevron",
    chevronRows,
    "Area Per Box (sq.ft.)",
    interiorImages,
    (r) => `${r.name} precision-cut chevron flooring (${r.size}) offering architectural symmetry and natural wood warmth.`,
  ),
  ...buildCategoryProducts(
    "Barn Wood Collection",
    "barn-wood",
    barnWoodRows,
    "Area Per Box (sq.ft.)",
    ["/assets/interior-dark.jpg", "/assets/product-4.jpg", "/assets/product-5.jpg"],
    (r) => `${r.name} from the Barn Wood Collection (${r.size}), featuring rich rustic character and wide-plank presence.`,
  ),
  ...buildCategoryProducts(
    "Ashwood Collection",
    "ashwood",
    ashwoodRows,
    "Area Per Box (sq.ft.)",
    interiorImages,
    (r) => `${r.name} from the Ashwood Collection (${r.size}), combining expressive ash grain with modern tones.`,
  ),
  ...buildCategoryProducts(
    "Hardwood Flooring",
    "hardwood",
    hardwoodRows,
    "Area Per Box (sq.ft.)",
    ["/assets/interior-dark.jpg", "/assets/interior-light.jpg", "/assets/product-1.jpg"],
    (r) => `${r.name} solid hardwood flooring (${r.size}) delivering timeless durability and natural timber depth.`,
  ),
  ...buildCategoryProducts(
    "3 Strip Flooring",
    "3-strip",
    threeStripRows,
    "Area Per Box (sq.ft.)",
    ["/assets/product-2.jpg", "/assets/product-3.jpg", "/assets/interior-light.jpg"],
    (r) => `${r.name} engineered 3-strip flooring (${r.size}) for vibrant, multi-stave interior surfaces.`,
  ),
  ...buildCategoryProducts(
    "Designer Parquet Tile & Geometric Patterns",
    "parquet",
    parquetRows,
    "Area Per Box (sq.ft.)",
    ["/assets/architecture-grid.png", "/assets/products-grid.png", "/assets/product-1.jpg", "/assets/product-4.jpg"],
    (r) => `${r.name} engineered wood designer parquet tile (${r.size}) with statement geometric detailing.`,
  ),
  ...buildCategoryProducts(
    "Metal Cladding for Exterior & Interior",
    "cladding",
    metalCladdingRows,
    "Area Per Plank (sq.ft.)",
    ["/assets/exterior-cladding.jpg", "/assets/exterior-deck.jpg"],
    (r) => `${r.name} (${r.size}) engineered for durable exterior facades and architectural interior feature walls.`,
  ),
  ...buildCategoryProducts(
    "Exterior Decking",
    "decking",
    exteriorDeckingRows,
    "Area Per Plank (sq.ft.)",
    ["/assets/exterior-deck.jpg", "/assets/exterior-cladding.jpg"],
    (r) => `${r.name} (${r.size}) built for outdoor terraces, poolside decks, and landscape architecture.`,
  ),
];

export const collections: CollectionItem[] = [
  {
    slug: "wood-n-art-collection",
    name: "Wood N Art Collection",
    detail: "Wide-plank engineered oak, walnut, merbau and Burma teak formats.",
    image: "/assets/interior-light.jpg",
    category: "Wood N Art Collection",
  },
  {
    slug: "herringbone-collection",
    name: "Herringbone Collection",
    detail: "Classic 600 × 90 mm engineered herringbone parquet planks.",
    image: "/assets/product-1.jpg",
    category: "Herringbone Collection",
  },
  {
    slug: "chevron-collection",
    name: "Chevron Collection",
    detail: "Precision-angled 660 × 92 mm chevron wood flooring.",
    image: "/assets/product-2.jpg",
    category: "Chevron Collection",
  },
  {
    slug: "barn-wood-collection",
    name: "Barn Wood Collection",
    detail: "Wide-format rustic oak surfaces with warm character.",
    image: "/assets/interior-dark.jpg",
    category: "Barn Wood Collection",
  },
  {
    slug: "ashwood-collection",
    name: "Ashwood Collection",
    detail: "Contemporary 1910 × 192 mm ashwood planks in curated finishes.",
    image: "/assets/product-3.jpg",
    category: "Ashwood Collection",
  },
  {
    slug: "hardwood-flooring",
    name: "Hardwood Flooring",
    detail: "18 mm solid hardwood flooring in oak, walnut and teak species.",
    image: "/assets/product-4.jpg",
    category: "Hardwood Flooring",
  },
  {
    slug: "3-strip-flooring",
    name: "3 Strip Flooring",
    detail: "Multi-stave 3-strip engineered flooring in walnut, oak and merbau.",
    image: "/assets/product-5.jpg",
    category: "3 Strip Flooring",
  },
  {
    slug: "designer-parquet-patterns",
    name: "Designer Parquet Tile & Geometric Patterns",
    detail: "Bespoke geometric tiles with brass, stone and natural timber inlays.",
    image: "/assets/architecture-grid.png",
    category: "Designer Parquet Tile & Geometric Patterns",
  },
  {
    slug: "metal-cladding",
    name: "Metal Cladding for Exterior & Interior",
    detail: "Fluted and plain metal cladding, WPC cladding and bamboo cladding.",
    image: "/assets/exterior-cladding.jpg",
    category: "Metal Cladding for Exterior & Interior",
  },
  {
    slug: "exterior-decking",
    name: "Exterior Decking",
    detail: "Bamboo, IPE, WPC, thermo ash, thermo pine, yellow balau and itauba decking.",
    image: "/assets/exterior-deck.jpg",
    category: "Exterior Decking",
  },
];
