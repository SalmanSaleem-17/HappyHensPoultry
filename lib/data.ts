import { PRICES, formatPKR } from "./order";

export const IMG = {
  packaging:
    "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779476573/packing_nzgmlo.png",
  icon: "/icon.png",
  poweredBy: "/powered-by-3core.png",
  eggsCloseUp:
    "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779475533/free-range-brown-eggs_twuqvn.png",
  eggsTray:
    "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779471532/brown-eggs-in-the-egg-tray-closeup_vwdpj2.png",
  sunrise:
    "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779476109/sun-rise_fbn62p.png",
  freeRange:
    "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779475533/free-range-brown-eggs_twuqvn.png",
  handCollected:
    "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779476108/handCollected_bu9sxc.png",
  insights: "/insights.svg",
  video:
    "https://res.cloudinary.com/dw6svuzvy/video/upload/v1779477798/Hens_Organic_Premium_Enhanced_sl09of.mp4",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/eggs", label: "Our Eggs" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export const CONTACT = {
  phone1: "+92 329 7189 007",
  phone1Raw: "+923297189007",
  phone2: "+92 321 7337 443",
  phone2Raw: "+923217337443",
  email: "sales@happyhenspoultry.com",
  address: ["Islamia Park,", "Lahore, Pakistan"],
  farm: ["140 KM, Bahria Town,", "Lahore, Pakistan"],
  hours: "Mon – Sat · 8 AM – 6 PM",
  whatsapp: "https://wa.me/923217337443",
  whatsappDisplay: "+92 321 7337 443",
  facebook: "https://www.facebook.com/happyhenspoultryfarm/",
  instagram: "https://www.instagram.com/happyhenspoultryfarm/",
};

export type IconKind = "shed" | "leaf" | "sun" | "drop" | "shield" | "truck";

export const FEATURES: {
  n: string;
  title: string;
  body: string;
  icon: IconKind;
}[] = [
  {
    n: "01",
    title: "Open sheds, no cages",
    body: "Our girls roam, dust-bathe and stretch their wings — the way nature intended.",
    icon: "shed",
  },
  {
    n: "02",
    title: "100% organic feed",
    body: "Carefully sourced grains and greens. No growth promoters. No chemicals.",
    icon: "leaf",
  },
  {
    n: "03",
    title: "No artificial light",
    body: "Hens follow the sun. Natural cycles for happier birds and better eggs.",
    icon: "sun",
  },
  {
    n: "04",
    title: "Vitamin D & Omega-3",
    body: "Naturally enriched eggs from sunshine, fresh air and a wholesome diet.",
    icon: "drop",
  },
  {
    n: "05",
    title: "Certified Humane",
    body: "Independently certified animal-friendly. Welfare verified, not claimed.",
    icon: "shield",
  },
  {
    n: "06",
    title: "Farm-fresh delivery",
    body: "Lahore for any order size. Other cities only on orders of more than 6 trays.",
    icon: "truck",
  },
];

export const PROCESS = [
  {
    n: "01",
    title: "Sunrise",
    body: "The flock wakes naturally as light returns to the open sheds. No timers, no artificial cycles.",
    image: IMG.sunrise,
  },
  {
    n: "02",
    title: "Free range",
    body: "Hens roam, forage, dust-bathe. Their day is theirs — exactly as it should be.",
    image: IMG.freeRange,
  },
  {
    n: "03",
    title: "Hand-collected",
    body: "Eggs are collected by our team gently, several times a day, never washed harshly.",
    image: IMG.handCollected,
  },
  {
    n: "04",
    title: "To your door",
    body: "Sorted, candled, packed in trays — delivered fresh across Lahore, or to other cities on orders of more than 6 trays.",
    image: IMG.packaging,
  },
];

export const REVIEWS = [
  {
    name: "Mr. Farrukh",
    title: "Verified Customer · Lahore",
    quote:
      "You can truly taste the story behind these eggs. They’re rich, fresh, and full of flavor.",
  },
  {
    name: "Mr. Ahmad",
    title: "Verified Customer · Islamabad",
    quote:
      "From the first bite, you can tell these eggs are different. The flavor is warm, natural, and comforting — just like a homemade mountain breakfast.",
  },
  {
    name: "A Happy Family",
    title: "Faisalabad",
    quote:
      "Switched our entire household to Happy Hens. The yolks are golden, the shells are strong, and the kids actually ask for eggs now.",
  },
];

// Blog data lives in utils/blogData.ts (full posts with body content).
// Re-export the summary array for previews and the blog index.
export { BLOG } from "../utils/blogData";

// Two-tier delivery model (enforced in the order form by lib/order.ts → deliveryProblem):
//  - LOCAL  → Lahore only, any order size
//  - BULK   → more than 6 trays ship to other cities
export const DELIVERY = {
  local: {
    label: "Local delivery",
    minOrder: "Any order size",
    cities: ["Lahore"],
    note: "Same-day or next-day to your door anywhere in Lahore.",
  },
  bulk: {
    label: "Bulk delivery",
    badge: "7+ trays",
    minOrder: "More than 6 trays",
    cities: ["Jhang Sadar", "Faisalabad", "Islamabad", "Rawalpindi", "Karachi", "Multan"],
    note: "Outside Lahore we deliver only on orders of more than 6 trays (30 eggs each).",
  },
} as const;

// Backward-compat alias for components that still iterate a flat list.
export const CITIES: readonly string[] = [
  ...DELIVERY.local.cities,
  ...DELIVERY.bulk.cities,
];

export const BREED_FACTS = [
  { label: "Varieties", value: "Brown · Black" },
  { label: "Origin", value: "Cuxhaven, Germany" },
  { label: "Egg colour", value: "Rich, deep brown" },
  { label: "Egg weight", value: "62 – 64 g" },
  { label: "Annual yield", value: "~ 305 / hen" },
  { label: "Temperament", value: "Calm, hardy, curious" },
];

export const PRODUCTS = [
  {
    name: "Half Dozen",
    count: "6 eggs",
    orderName: "6 Eggs Pack",
    price: formatPKR(PRICES["6 Eggs Pack"]),
    desc: "Perfect for trying us out or for a small household.",
    popular: false,
    imageClosed:
      "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779465052/6-eggs-close-image_uyuhxf.png",
    imageOpen:
      "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779465010/6-eggs-open-box_lqquvx.jpg",
  },
  {
    name: "Dozen Tray",
    count: "12 eggs",
    orderName: "12 Eggs Pack",
    price: formatPKR(PRICES["12 Eggs Pack"]),
    desc: "Our most popular size — ideal for a week of breakfasts.",
    popular: true,
    imageClosed:
      "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779465043/12-eggs-close-box_zpfsv1.png",
    imageOpen:
      "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779465007/12-eggs-open-box_ivacov.jpg",
  },
  {
    name: "Family Pack",
    count: "30 eggs",
    orderName: "30 Eggs Tray",
    price: formatPKR(PRICES["30 Eggs Tray"]),
    desc: "Bulk pricing for big families and serious egg lovers.",
    popular: false,
    imageClosed:
      "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779465046/1-Tray-Packed_gklopj.png",
    imageOpen:
      "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779465043/1-Tray-Opened_ylsjqs.png",
  },
];

export const MARQUEE = [
  "Free Range",
  "Lohmann Brown",
  "Lohmann Black",
  "Organic Feed",
  "Vitamin D · Omega-3",
  "Pure Goodness in Every Shell",
];

export const WHY_DIFFERENT = [
  {
    title: "Pure & Natural",
    body: "Produced entirely without the use of hormones or antibiotics.",
  },
  {
    title: "Organic Nutrition",
    body: "Our hens enjoy a diet of 100% organic, high-grade feed.",
  },
  {
    title: "True Free-Range",
    body: "Our birds roam freely for hours daily, foraging for their natural diet of plants and insects.",
  },
  {
    title: "Nutrient Dense",
    body: "Each egg is a powerhouse of protein, iron, zinc, and essential vitamins (A, D, E & Omega-3).",
  },
  {
    title: "Don’t Skip the Yolk",
    body: "The yolk contains 50% of the egg’s total protein and vital nutrients.",
  },
  {
    title: "Vision & Heart Care",
    body: "Naturally occurring Lutein helps support eye health and cardiovascular wellness.",
  },
  {
    title: "Daily Goodness",
    body: "Research suggests enjoying up to two eggs a day is a healthy way to fuel your body without impacting heart health.",
  },
];

// PCSIR — Pakistan Council of Scientific & Industrial Research lab test results.
// Government of Pakistan certificate, report no. FBRC/SU/ANAL./REP./1414.
// Tested at PCSIR Laboratories Complex, Ferozepur Road, Lahore.
export const CERTIFICATION = {
  issuer: {
    authority: "Government of Pakistan",
    ministry: "Ministry of Science & Technology",
    lab: "PCSIR Laboratories Complex · Lahore",
    accreditation: "UNICERT · SAS K004",
  },
  report: {
    number: "FBRC/SU/ANAL./REP./1414",
    issued: "February 2026",
    method: "A.O.A.C., 2023",
    sample: "Happy Hens free-range egg",
    nonCompliance: "Nil",
  },
  // The scanned PCSIR test report served from /public.
  document: {
    url: "/certificate-happy-hens.jpeg",
    downloadAs: "HappyHens-PCSIR-Test-Report-2026.jpeg",
  },
  // Numbers per 100 g of egg, straight from the test report.
  results: [
    { label: "Protein",       value: "16.56", unit: "g",  highlight: true  },
    { label: "Omega-3",       value: "380",   unit: "mg", highlight: true  },
    { label: "Energy",        value: "144.24", unit: "kcal" },
    { label: "Fat",           value: "7.60",  unit: "g" },
    { label: "Carbohydrates", value: "2.40",  unit: "g" },
    { label: "Moisture",      value: "72.40", unit: "g" },
    { label: "Vitamin D",     value: "1.97",  unit: "μg", highlight: true  },
    { label: "Magnesium",     value: "14.86", unit: "mg" },
    { label: "Zinc",          value: "0.36",  unit: "mg" },
    { label: "Ash",           value: "1.00",  unit: "g" },
    { label: "Fiber",         value: "—",     unit: "not detected" },
  ] as Array<{
    label: string;
    value: string;
    unit: string;
    highlight?: boolean;
  }>,
};

export const INSIGHTS: {
  value: string;
  label: string;
  kind: "more" | "less";
}[] = [
  { value: "4–6×", label: "More Vitamin D", kind: "more" },
  { value: "2×", label: "More Omega-3", kind: "more" },
  { value: "3×", label: "More Vitamin E", kind: "more" },
  { value: "+10%", label: "More high-quality protein", kind: "more" },
  { value: "+30%", label: "More zinc & magnesium", kind: "more" },
  { value: "2/3", label: "More Vitamin A", kind: "more" },
  { value: "1/3", label: "Less cholesterol", kind: "less" },
  { value: "1/4", label: "Less saturated fat", kind: "less" },
];

// Achaar (pickle) — one product sold in three jar sizes.
// Prices come from lib/order.ts → CATALOG.
export const ACHAAR = {
  name: "Mixed Crushed Pickle",
  localName: "Mix Crushed Desi Achaar",
  desc: "Our homemade mix crushed desi achaar — a traditional mango pickle made in small batches with no preservatives. Raw mango, green chillies, carrot, garlic and curry leaves, crushed with homemade spices and cured in cold-pressed mustard oil.",
  ingredients: [
    "Mango",
    "Green Chillies",
    "Carrot",
    "Garlic",
    "Curry Leaves",
    "Cold-Pressed Mustard Oil",
    "Homemade Spices",
  ],
  badges: ["100% Natural Ingredients", "No Preservatives", "Traditional Recipe"],
  images: [
    { src: "/achaar/achaar-jar-front.webp", alt: "Mix Crushed Desi Achaar jar, front label" },
    { src: "/achaar/achaar-jar-spoon.webp", alt: "Spoonful of mixed crushed achaar beside the jar" },
    { src: "/achaar/achaar-jar-lid.webp", alt: "Happy Hens Poultry Farm achaar jar lid" },
  ],
  sizes: [
    { label: "325 g", price: formatPKR(PRICES["Mixed Crushed Pickle 325g Jar"]), orderName: "Mixed Crushed Pickle 325g Jar" },
    { label: "500 g", price: formatPKR(PRICES["Mixed Crushed Pickle 500g Jar"]), orderName: "Mixed Crushed Pickle 500g Jar" },
    { label: "1000 g", price: formatPKR(PRICES["Mixed Crushed Pickle 1000g Jar"]), orderName: "Mixed Crushed Pickle 1000g Jar" },
  ],
} as const;
