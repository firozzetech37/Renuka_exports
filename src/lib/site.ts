/** All company facts and copy live here so they can be edited in one place. */
export const site = {
  name: "Renuka Exports Private Limited",
  url: "https://www.renukaexports.com",
  description:
    "Renuka Exports is a professionally managed garment manufacturer and exporter of high-quality woven apparel.",
  profilePdf: "/renuka-exports-company-profile.pdf",
  address: ["723, Udyog Vihar Phase V", "Sector 19, Gurugram", "Haryana 122016, India"],
  phones: ["+91 124 400 6641", "+91 124 400 6642", "+91 92207 50515"],
  business: {
    name: "Neha Singh",
    role: "Business Development Manager",
    phone: "+91 96500 68475",
    email: "neha@renukaexports.com",
  },
  director: {
    name: "Firozze Kamaal Abbasi",
    role: "CEO & Managing Director",
    email: "firozze@renukaexports.com",
  },
};

export const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;

export const nav = [
  { href: "/who-we-are", label: "Who we are" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/collections", label: "Collections" },
];

export const facts = [
  { value: "48+", label: "years of in-house production" },
  { value: "500", label: "skilled professionals" },
  { value: "75,000–90,000", label: "pieces packed every month" },
  { value: "200", label: "single needle machines" },
];

/** h = display height in px, tuned so the marks look evenly weighted. */
export type Logo = { file: string; name: string; w: number; ht: number; h: number };

/** Coloured and black marks alternate so colour is spread along both rows. */
export const clients: Logo[] = [
  { file: "hm", name: "H&M", w: 184, ht: 121, h: 42 },
  { file: "ardene", name: "Ardene", w: 421, ht: 94, h: 28 },
  { file: "walmart", name: "Walmart", w: 588, ht: 139, h: 34 },
  { file: "about-you", name: "About You", w: 531, ht: 107, h: 27 },
  { file: "macys", name: "Macy's", w: 518, ht: 141, h: 36 },
  { file: "suzy-shier", name: "Suzy Shier", w: 215, ht: 108, h: 40 },
  { file: "tjmaxx", name: "T.J.Maxx", w: 308, ht: 119, h: 38 },
  { file: "tillys", name: "Tillys", w: 768, ht: 102, h: 20 },
  { file: "jcpenney", name: "JCPenney", w: 547, ht: 127, h: 32 },
  { file: "derek-heart", name: "Derek Heart", w: 616, ht: 99, h: 24 },
  { file: "ross", name: "Ross", w: 422, ht: 117, h: 30 },
  { file: "capri-collection", name: "Capri Collection", w: 282, ht: 139, h: 44 },
  { file: "belk", name: "Belk", w: 353, ht: 118, h: 36 },
  { file: "paragon", name: "Paragon Clothing", w: 345, ht: 103, h: 38 },
  { file: "reliance", name: "Reliance Industries Limited", w: 233, ht: 162, h: 54 },
];

export const partners = {
  overseas: [
    "T.J.Maxx", "Ross", "Belk", "JCPenney", "Macy's", "Tillys", "Derek Heart", "Planet Gold",
    "Walmart", "Suzy Shier", "Capri Collection", "About You", "RD Style", "Paragon Clothing", "Ardene",
  ],
  domestic: ["H&M", "Reliance Industries Limited", "Latin Quarters", "Zink London", "Cover Story", "So What"],
};

export const certifications = [
  { file: "grs", name: "Global Recycled Standard", w: 580, ht: 282 },
  { file: "gots", name: "Global Organic Textile Standard", w: 314, ht: 314 },
  { file: "sedex", name: "Sedex", w: 618, ht: 175 },
];

export const capabilities = [
  { term: "Products", detail: "Women's and men's apparel in wovens, denim and knits" },
  { term: "Fabrics", detail: "Rayon and viscose, polyester, cotton, denim, yarn dyed, linen and more" },
  { term: "Facility", detail: "Fully integrated manufacturing unit in Gurgaon, with no outward processing" },
  { term: "Capacity", detail: "75,000–90,000 pieces packed monthly, with expansion planned" },
  { term: "Markets", detail: "Domestic and international" },
];

export const machinery = [
  ["Single needle machines", "200"],
  ["Overlock machines", "18"],
  ["Flatlock machines", "3"],
  ["Double needle machines", "2"],
  ["Chain stitch machines", "2"],
  ["Feed-off-the-arm machines", "2"],
  ["Manual embroidery machine", "1"],
  ["CAD and plotter", "1"],
  ["Cutting machines", "7"],
  ["Fusing machines", "2"],
  ["Edge cutters", "2"],
  ["Pressing tables", "20"],
  ["Steam boilers", "4"],
  ["Industrial washing machine", "100 kg"],
  ["Tumbler", "25 kg"],
  ["Hydro extractor", "20 kg"],
  ["Backup power generators", "2"],
];

export type Look = { src: string; name: string };
const looks = (dir: string, names: string[]): Look[] =>
  names.map((name, i) => ({ src: `/images/${dir}/${String(i + 1).padStart(2, "0")}.jpg`, name }));

type Collection = {
  id: string;
  title: string;
  cover: string;
  /** Position in `looks` of the style the homepage shows after the cover. */
  second: number;
  /**
   * Positions in `looks` shown large on the collections page, and on which side. The grid is four wide and a large
   * photo fills four places, so keep (number of looks + 3 x number of large ones) a multiple of 4 to avoid gaps.
   */
  large: Record<number, "left" | "right">;
  text: string;
  looks: Look[];
};

export const collections: Collection[] = [
  {
    id: "womenswear",
    title: "Womenswear",
    cover: "/images/women/01.jpg",
    second: 1,
    large: { 0: "left" },
    text: "Timeless fashion with modern identity, from classic to contemporary.",
    looks: looks("women", [
      "Belted shirt dress", "Tiered colour-block dress", "Dress with cropped jacket",
      "Shirt and shorts set", "Sheer high-neck blouse", "Tie-front cut-out dress",
      "Printed camisole set", "Pleated mini dress with belt", "Smocked top and wrap mini skirt",
    ]),
  },
  {
    id: "menswear",
    title: "Menswear",
    cover: "/images/men/01.jpg",
    second: 6,
    large: { 0: "left", 4: "right", 14: "left", 15: "right" },
    text: "Classic menswear blended with contemporary design.",
    looks: looks("men", [
      "Floral print camp shirt", "Checked long-sleeve shirt", "Geometric print shirt",
      "Panelled print camp shirt", "Printed shirt and trousers", "Striped shirt with patch pocket",
      "Border stripe camp shirt", "Textured short-sleeve shirt", "Checked two-pocket shirt",
      "Two-pocket overshirt", "Black two-pocket shirt", "Pink button-down shirt",
      "Fine stripe shirt", "Cream long-sleeve shirt", "Checked utility shirt", "Band-collar shirt",
    ]),
  },
  {
    id: "denim",
    title: "Denim",
    cover: "/images/denim/01.jpg",
    second: 8,
    large: { 0: "left", 8: "left", 10: "right" },
    text: "Structured dresses, corsetry, separates and tailoring in denim.",
    looks: looks("denim", [
      "Halter waistcoat and flared skirt", "Strapless corset and skirt", "Halter waistcoat, detail",
      "Strapless top and slit skirt", "Halter bralette and skirt", "Halter bralette and cargo jeans",
      "Zip-front halter dress", "Puff-sleeve mini dress", "Halter waistcoat and wide-leg jeans",
      "Button-front trousers, detail", "Lace-up corset belt",
    ]),
  },
];
