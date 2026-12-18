/** Shared option lists for the order / contact form. Safe to import on client and server. */

/**
 * Everything a customer can order, with prices in PKR. This is the single
 * source of prices: the product cards in lib/data.ts read from here too.
 */
export const CATALOG = [
  {
    id: "eggs",
    label: "Eggs",
    blurb: "Free-range brown eggs",
    items: [
      { name: "6 Eggs Pack", title: "Half Dozen", sub: "6 eggs", price: 250 },
      { name: "12 Eggs Pack", title: "Dozen", sub: "12 eggs", price: 500 },
      { name: "30 Eggs Tray", title: "Family Pack", sub: "30 eggs · 1 tray", price: 1250 },
    ],
  },
  {
    id: "achaar",
    label: "Achaar (Pickle)",
    blurb: "Mix crushed desi achaar",
    items: [
      { name: "Mixed Crushed Pickle 325g Jar", title: "325 g Jar", sub: "", price: 585 },
      { name: "Mixed Crushed Pickle 500g Jar", title: "500 g Jar", sub: "", price: 900 },
      { name: "Mixed Crushed Pickle 1000g Jar", title: "1 kg Jar", sub: "", price: 1800 },
    ],
  },
] as const;

export type CategoryId = (typeof CATALOG)[number]["id"];
export type Product = (typeof CATALOG)[number]["items"][number]["name"];

export const PRODUCTS: readonly Product[] = CATALOG.flatMap((c) =>
  c.items.map((i) => i.name)
);

export const PRICES = Object.fromEntries(
  CATALOG.flatMap((c) => c.items.map((i) => [i.name, i.price]))
) as Record<Product, number>;

/** Quantity per product; products not in the order are 0 or missing. */
export type OrderItems = Partial<Record<Product, number>>;

/** 1250 → "PKR 1,250" (same output on server and client). */
export function formatPKR(n: number) {
  return `PKR ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function orderTotal(items: OrderItems) {
  return PRODUCTS.reduce((sum, p) => sum + (items[p] ?? 0) * PRICES[p], 0);
}

/** "7 × 30 Eggs Tray, 1 × Mixed Crushed Pickle 500g Jar" in catalogue order. */
export function describeOrder(items: OrderItems) {
  return PRODUCTS.filter((p) => (items[p] ?? 0) > 0)
    .map((p) => `${items[p]} × ${p}`)
    .join(", ");
}

/** Form field name carrying the quantity of one product. */
export const qtyField = (p: Product) => `qty:${p}`;

export const PAYMENT_METHODS = ["Cash", "Bank Transfer"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

/** Cities shown in the order form, grouped for the dropdown. */
export const CITY_GROUPS = [
  { label: "Lahore · any order size", cities: ["Lahore"] },
  {
    label: "Other cities · more than 6 trays",
    cities: ["Jhang", "Faisalabad", "Islamabad", "Rawalpindi"],
  },
  {
    label: "Punjab · more than 6 trays",
    cities: [
      "Ahmadpur East",
      "Alipur",
      "Arifwala",
      "Attock",
      "Bahawalnagar",
      "Bahawalpur",
      "Bhakkar",
      "Bhalwal",
      "Burewala",
      "Chakwal",
      "Chichawatni",
      "Chiniot",
      "Chishtian",
      "Chunian",
      "Daska",
      "Depalpur",
      "Dera Ghazi Khan",
      "Dina",
      "Dunyapur",
      "Fateh Jang",
      "Ferozewala",
      "Fort Abbas",
      "Gojra",
      "Gujar Khan",
      "Gujranwala",
      "Gujrat",
      "Hafizabad",
      "Haroonabad",
      "Hasilpur",
      "Haveli Lakha",
      "Jahanian",
      "Jalalpur Jattan",
      "Jampur",
      "Jaranwala",
      "Jatoi",
      "Jauharabad",
      "Jhelum",
      "Kabirwala",
      "Kahror Pakka",
      "Kamalia",
      "Kamoke",
      "Kasur",
      "Khanewal",
      "Khanpur",
      "Kharian",
      "Khushab",
      "Kot Addu",
      "Kot Radha Kishan",
      "Lalamusa",
      "Layyah",
      "Liaquatpur",
      "Lodhran",
      "Mailsi",
      "Mandi Bahauddin",
      "Mian Channu",
      "Mianwali",
      "Minchinabad",
      "Multan",
      "Muridke",
      "Murree",
      "Muzaffargarh",
      "Nankana Sahib",
      "Narowal",
      "Okara",
      "Pakpattan",
      "Pattoki",
      "Phalia",
      "Pind Dadan Khan",
      "Pir Mahal",
      "Quaidabad",
      "Rahim Yar Khan",
      "Rajanpur",
      "Renala Khurd",
      "Sadiqabad",
      "Sahiwal",
      "Samundri",
      "Sangla Hill",
      "Sargodha",
      "Shakargarh",
      "Sheikhupura",
      "Shorkot",
      "Shujabad",
      "Sialkot",
      "Sillanwali",
      "Taunsa",
      "Taxila",
      "Toba Tek Singh",
      "Vehari",
      "Wah Cantt",
      "Wazirabad",
      "Yazman",
      "Zafarwal",
    ],
  },
  { label: "Elsewhere · more than 6 trays", cities: ["Other"] },
] as const;

/** Flat list of every selectable city. */
export const CITIES: readonly string[] = CITY_GROUPS.flatMap((g) => g.cities);

/** The only city we deliver to for any order size. */
export const LOCAL_CITY = "Lahore";
/** The product counted as a "tray", and how many an out-of-Lahore order needs. */
export const TRAY_PRODUCT: Product = "30 Eggs Tray";
export const OUTSTATION_MIN_TRAYS = 7; // "more than 6 trays"
export const MAX_QUANTITY = 500; // per item

/**
 * Delivery rule: Lahore takes any order; every other city needs more than
 * 6 trays (30 Eggs Tray × 7 or more). Other items can ride along on such an
 * order. Returns a message when the order breaks the rule.
 */
export function deliveryProblem(city: string, items: OrderItems) {
  if (!city || city === LOCAL_CITY) return null;
  const trays = items[TRAY_PRODUCT] ?? 0;
  if (trays >= OUTSTATION_MIN_TRAYS) return null;
  const need =
    trays === 0
      ? `at least ${OUTSTATION_MIN_TRAYS} × "${TRAY_PRODUCT}"`
      : `${OUTSTATION_MIN_TRAYS - trays} more "${TRAY_PRODUCT}" (${OUTSTATION_MIN_TRAYS} in total)`;
  return `Outside Lahore we deliver only orders with more than 6 trays. Please add ${need}, or choose Lahore as your city. Achaar and smaller packs can come along on the same order.`;
}

/** Company that operates Happy Hens Poultry Farm and receives payments. */
export const COMPANY = "3CORE Traders (Private) Limited";

/** Bank account for "Bank Transfer" payments. */
export const BANK = {
  bank: "Bank Alfalah",
  branch: "Jail Road Branch, Lahore",
  title: COMPANY,
  accountNumber: "06121011431886",
  iban: "PK43ALFH0612001011431886",
} as const;

/** Accepted payment-receipt uploads. */
export const RECEIPT_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
] as const;
export const RECEIPT_ACCEPT = RECEIPT_TYPES.join(",");
export const MAX_RECEIPT_BYTES = 5 * 1024 * 1024; // 5 MB

export type OrderEnquiry = {
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  /** Order summary, e.g. "7 × 30 Eggs Tray, 1 × Mixed Crushed Pickle 500g Jar (est. PKR 9,650)". */
  product: string;
  /** ISO date, YYYY-MM-DD */
  deliveryDate: string;
  notes: string;
  payment: PaymentMethod;
};

/** Today's date as YYYY-MM-DD in Pakistan time. */
export function todayInPakistan() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** "2026-10-13" → "Tue, 13 Oct 2026". Returns the input unchanged if it is not a valid date. */
export function formatDeliveryDate(iso: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
}
