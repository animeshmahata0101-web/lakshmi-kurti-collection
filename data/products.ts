import { basePath } from "@/lib/base";

export type Category = "Daily Wear" | "Printed" | "Festive" | "Straight";

export type Product = {
  slug: string;
  name: string;
  category: Category;
  price: number;
  mrp?: number;
  color: { name: string; hex: string };
  fabric: string;
  print: string;
  sizes: string[];
  badge?: "New" | "Bestseller" | "Restocked";
  blurb: string;
  description: string;
  care: string;
  image: string;
};

// Placeholder catalogue for the demo. Swap names, prices and photos with the
// real collection whenever it is ready.
const img = (slug: string) => `${basePath}/images/products/${slug}.svg`;

export const products: Product[] = [
  {
    slug: "meera-straight-cotton-kurti",
    name: "Meera Straight Cotton Kurti",
    category: "Straight",
    price: 899,
    mrp: 1299,
    color: { name: "Deep Maroon", hex: "#7B1E2B" },
    fabric: "Pure cotton · 120 GSM",
    print: "Tonal thread embroidery at the placket",
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "Bestseller",
    blurb: "A clean straight cut with a notched neckline and hand-finished hem.",
    description:
      "Our most-loved everyday silhouette: a straight kurti in breathable pure cotton with side slits, three-quarter sleeves and a quietly embroidered placket. Cut to fall just below the knee.",
    care: "Machine wash cold, gentle cycle. Do not bleach. Line dry in shade.",
    image: img("meera-straight-cotton-kurti"),
  },
  {
    slug: "nandini-printed-kurti",
    name: "Nandini Printed Kurti",
    category: "Printed",
    price: 799,
    mrp: 1099,
    color: { name: "Indigo Bloom", hex: "#2B3A5C" },
    fabric: "Pure cotton · hand-block print",
    print: "Hand-block floral motifs",
    sizes: ["S", "M", "L", "XL"],
    blurb: "Classic block-print florals on a soft indigo ground.",
    description:
      "A relaxed printed kurti with a mandarin collar and wooden buttons. The hand-block floral pattern is printed in small batches, so no two pieces sit exactly alike.",
    care: "Hand wash separately for the first wash. Line dry in shade.",
    image: img("nandini-printed-kurti"),
  },
  {
    slug: "anokhi-chikankari-kurti",
    name: "Anokhi Chikankari Kurti",
    category: "Festive",
    price: 1499,
    mrp: 1999,
    color: { name: "Ivory", hex: "#EFE6D6" },
    fabric: "Pure cotton · chikankari embroidery",
    print: "Shadow-work chikankari",
    sizes: ["S", "M", "L", "XL", "XXL"],
    badge: "New",
    blurb: "Ivory chikankari, made for slow evenings and celebrations.",
    description:
      "Hand-embroidered chikankari across the yoke and sleeves, finished with a gold-tone border at the hem. Paired best with palazzos or a contrast dupatta.",
    care: "Dry clean recommended. If washing, turn inside out and use cold water.",
    image: img("anokhi-chikankari-kurti"),
  },
  {
    slug: "saanvi-a-line-kurti",
    name: "Saanvi A-Line Kurti",
    category: "Daily Wear",
    price: 749,
    mrp: 999,
    color: { name: "Olive", hex: "#6B6B45" },
    fabric: "Pure cotton · 100 GSM",
    print: "Solid with pintuck yoke",
    sizes: ["S", "M", "L", "XL"],
    blurb: "An easy A-line with pintucks and a soft, fluid drape.",
    description:
      "Light cotton, a flattering A-line fall and tiny pintucks at the yoke. The kind of kurti you reach for without thinking.",
    care: "Machine wash cold. Tumble dry low.",
    image: img("saanvi-a-line-kurti"),
  },
  {
    slug: "radha-bandhani-kurti",
    name: "Radha Bandhani Kurti",
    category: "Festive",
    price: 1299,
    mrp: 1699,
    color: { name: "Maroon & Gold", hex: "#8A2432" },
    fabric: "Cotton silk blend",
    print: "Bandhani dots with zari accents",
    sizes: ["M", "L", "XL", "XXL"],
    badge: "Restocked",
    blurb: "Bandhani dots and a whisper of zari for festive days.",
    description:
      "A festive straight kurti with bandhani-inspired dots, a zari-trimmed neckline and side pockets. Back in stock by popular demand.",
    care: "Dry clean only.",
    image: img("radha-bandhani-kurti"),
  },
  {
    slug: "ira-mul-cotton-kurti",
    name: "Ira Mul Cotton Kurti",
    category: "Daily Wear",
    price: 699,
    color: { name: "Mustard", hex: "#C08A2E" },
    fabric: "Mul cotton · ultra soft",
    print: "Solid",
    sizes: ["S", "M", "L", "XL", "XXL"],
    blurb: "Featherlight mul cotton for the warmest days.",
    description:
      "Our lightest cotton kurti: mul mul, a curved hem and a relaxed fit that gets softer with every wash.",
    care: "Hand wash cold. Line dry.",
    image: img("ira-mul-cotton-kurti"),
  },
  {
    slug: "jui-hand-block-kurti",
    name: "Jui Hand-Block Kurti",
    category: "Printed",
    price: 999,
    mrp: 1299,
    color: { name: "Teal", hex: "#2F6F6A" },
    fabric: "Pure cotton · hand-block print",
    print: "Jaipuri hand-block vine",
    sizes: ["S", "M", "L", "XL"],
    blurb: "A vine print in deep teal with contrast piping.",
    description:
      "Hand-blocked in Jaipur, sewn in Surat. A straight kurti with contrast piping, a keyhole neckline and deep side slits.",
    care: "Hand wash separately. Iron on reverse.",
    image: img("jui-hand-block-kurti"),
  },
  {
    slug: "tara-straight-kurti",
    name: "Tara Straight Kurti",
    category: "Straight",
    price: 849,
    color: { name: "Ink Black", hex: "#23201F" },
    fabric: "Pure cotton · 110 GSM",
    print: "Solid with silver-tone buttons",
    sizes: ["S", "M", "L", "XL"],
    blurb: "The little black kurti: clean lines, silver-tone buttons.",
    description:
      "A minimal straight kurti with a Mandarin collar, silver-tone buttons and a back yoke. Office to dinner without a second thought.",
    care: "Machine wash cold with like colours.",
    image: img("tara-straight-kurti"),
  },
  {
    slug: "kajal-embroidered-kurti",
    name: "Kajal Embroidered Kurti",
    category: "Festive",
    price: 1399,
    mrp: 1799,
    color: { name: "Wine", hex: "#5E1620" },
    fabric: "Cotton blend · embroidered",
    print: "Thread embroidery at yoke",
    sizes: ["M", "L", "XL", "XXL"],
    blurb: "Dense yoke embroidery on a deep wine ground.",
    description:
      "A festive statement with hand-guided embroidery across the yoke and a scalloped hem. Lined for comfort.",
    care: "Dry clean only.",
    image: img("kajal-embroidered-kurti"),
  },
  {
    slug: "sita-angrakha-kurti",
    name: "Sita Angrakha Kurti",
    category: "Straight",
    price: 1199,
    mrp: 1499,
    color: { name: "Saffron", hex: "#C4702B" },
    fabric: "Pure cotton · angrakha cut",
    print: "Solid with tie-up detail",
    sizes: ["S", "M", "L", "XL"],
    badge: "New",
    blurb: "An angrakha wrap with a tie-up detail and flared hem.",
    description:
      "Inspired by classic angrakha cuts: overlapping panels, a side tie-up and a gently flared hem. Comfortable enough for all-day wear.",
    care: "Machine wash cold. Do not wring.",
    image: img("sita-angrakha-kurti"),
  },
  {
    slug: "gauri-printed-kurti",
    name: "Gauri Printed Kurti",
    category: "Printed",
    price: 899,
    mrp: 1199,
    color: { name: "Coral", hex: "#C0504A" },
    fabric: "Pure cotton · screen print",
    print: "Small-batch screen floral",
    sizes: ["S", "M", "L", "XL", "XXL"],
    blurb: "Sunny coral florals with a soft V neckline.",
    description:
      "A cheerful printed kurti with a V neckline, wooden buttons and a slightly curved hem. Easy with white pants.",
    care: "Machine wash cold. Line dry in shade.",
    image: img("gauri-printed-kurti"),
  },
  {
    slug: "devika-chanderi-kurti",
    name: "Devika Chanderi Kurti",
    category: "Festive",
    price: 1599,
    mrp: 2099,
    color: { name: "Midnight Indigo", hex: "#1E2A4A" },
    fabric: "Chanderi cotton silk",
    print: "Gold zari buti",
    sizes: ["S", "M", "L", "XL"],
    blurb: "Sheer chanderi with scattered zari butis.",
    description:
      "Our most special festive piece: a chanderi kurti with woven zari butis, a round neckline and a full lining. Light as air, rich as an heirloom.",
    care: "Dry clean only. Store folded with a muslin layer.",
    image: img("devika-chanderi-kurti"),
  },
];

export const categories: (Category | "All")[] = [
  "All",
  "Daily Wear",
  "Printed",
  "Festive",
  "Straight",
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
