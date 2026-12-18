import { ACHAAR, CERTIFICATION, CONTACT, IMG, PRODUCTS } from "./data";
import { CATALOG, PRICES, formatPKR } from "./order";

/** Canonical public address of the site (no trailing slash). */
export const SITE_URL = "https://happyhenspoultry.com";
export const SITE_NAME = "Happy Hens Poultry Farm";

/**
 * Open Graph fields every page shares. Next.js replaces (not merges) a
 * parent's openGraph, so pages spread this into their own.
 */
export const baseOpenGraph = {
  type: "website" as const,
  siteName: "Happy Hens Poultry Farm",
  locale: "en_PK",
  images: [
    {
      url: "https://res.cloudinary.com/dw6svuzvy/image/upload/v1779471532/brown-eggs-in-the-egg-tray-closeup_vwdpj2.png",
      alt: "Fresh free-range brown eggs from Happy Hens Poultry Farm",
    },
  ],
};

/** Absolute URL for a site path or a full URL left as is. */
export const absUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

/** Lahore neighbourhoods we deliver to — real place names people search with. */
export const LAHORE_AREAS = [
  "DHA",
  "Gulberg",
  "Johar Town",
  "Model Town",
  "Bahria Town",
  "Wapda Town",
  "Garden Town",
  "Cantt",
  "Iqbal Town",
  "Faisal Town",
  "Valencia",
  "Lake City",
];

/** Renders one JSON-LD block. `<` is escaped so content can't close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const lowest = Math.min(...Object.values(PRICES));
const highest = Math.max(...Object.values(PRICES));

/** The business, used on every page. */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  alternateName: "Happy Hens",
  description:
    "Organic free-range brown eggs and homemade desi achaar, delivered fresh to homes, cafés and shops across Lahore.",
  url: SITE_URL,
  logo: absUrl(IMG.icon),
  image: [IMG.eggsTray, absUrl(ACHAAR.images[0].src)],
  telephone: CONTACT.phone2Raw,
  email: CONTACT.email,
  priceRange: `${formatPKR(lowest)} – ${formatPKR(highest)}`,
  currenciesAccepted: "PKR",
  paymentAccepted: "Cash, Bank Transfer",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Islamia Park",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  areaServed: [
    { "@type": "City", name: "Lahore" },
    { "@type": "AdministrativeArea", name: "Punjab, Pakistan" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: CONTACT.phone2Raw,
    contactType: "sales",
    areaServed: "PK",
    availableLanguage: ["English", "Urdu"],
  },
  sameAs: [CONTACT.facebook, CONTACT.instagram],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en-PK",
  publisher: { "@id": `${SITE_URL}/#business` },
};

const EGG_IMAGE: Record<string, string> = Object.fromEntries(
  PRODUCTS.map((p) => [p.orderName, p.imageClosed])
);

type CatalogItem = { name: string; title: string; sub: string; price: number };
const ALL_ITEMS: CatalogItem[] = CATALOG.flatMap(
  (c): readonly CatalogItem[] => c.items
);

/** Every item for sale, with PKR prices from the catalogue. */
export const productsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Happy Hens eggs and achaar",
  itemListElement: ALL_ITEMS.map((item, i) => {
    const isEgg = item.name in EGG_IMAGE;
    return {
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: isEgg
          ? `Organic Free-Range Brown Eggs — ${item.title} (${item.sub})`
          : `Mix Crushed Desi Achaar — ${item.title}`,
        image: isEgg ? EGG_IMAGE[item.name] : absUrl(ACHAAR.images[0].src),
        description: isEgg
          ? "Free-range brown eggs from Lohmann hens raised in open sheds on organic feed. Hand-collected, candled and delivered fresh in Lahore."
          : `Homemade mixed crushed pickle with ${ACHAAR.ingredients.join(", ").toLowerCase()}. No preservatives.`,
        brand: { "@type": "Brand", name: SITE_NAME },
        offers: {
          "@type": "Offer",
          price: item.price,
          priceCurrency: "PKR",
          availability: "https://schema.org/InStock",
          url: absUrl(isEgg ? "/eggs" : "/eggs#achaar"),
          seller: { "@id": `${SITE_URL}/#business` },
          areaServed: "Lahore",
        },
      },
    };
  }),
};

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: absUrl(t.path),
    })),
  };
}

const price = (name: keyof typeof PRICES) => formatPKR(PRICES[name]);
const result = (label: string) =>
  CERTIFICATION.results.find((r) => r.label === label)!;

/** Questions people actually ask before ordering. Shown on the home page and as FAQ schema. */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "Do you deliver organic eggs in Lahore?",
    a: `Yes. We deliver farm-fresh organic, free-range eggs to every part of Lahore — including ${LAHORE_AREAS.slice(0, -1).join(", ")} and ${LAHORE_AREAS.at(-1)} — with no minimum order. Most orders arrive the same day or the next day. Outside Lahore, we deliver orders of more than 6 trays.`,
  },
  {
    q: "What is the price of a tray of eggs?",
    a: `A 30-egg tray (Family Pack) is ${price("30 Eggs Tray")}. A dozen is ${price("12 Eggs Pack")} and a half dozen is ${price("6 Eggs Pack")}. Delivery charges, if any, are confirmed when we call you about your order.`,
  },
  {
    q: "Are Happy Hens eggs desi eggs?",
    a: "Our eggs come from Lohmann Brown and Lohmann Black hens rather than a desi breed, but they are raised the way desi hens are — outdoors in open sheds, with no cages and no artificial light, eating organic feed. The result is a rich brown egg with a deep golden yolk that many customers choose instead of desi anday.",
  },
  {
    q: "Why are free-range brown eggs healthier?",
    a: `Hens that roam in sunlight and eat a clean diet lay more nutritious eggs. A Government of Pakistan PCSIR laboratory test of our eggs found ${result("Protein").value} g protein, ${result("Omega-3").value} mg Omega-3 and ${result("Vitamin D").value} μg Vitamin D per 100 g, with no hormones or antibiotics used on the farm.`,
  },
  {
    q: "How do I order eggs or achaar online?",
    a: `Fill in the order form on our contact page, choose eggs, achaar or both, and pick a delivery date. You can also call or WhatsApp us on ${CONTACT.phone2}. Pay cash on delivery or by bank transfer.`,
  },
  {
    q: "What is in your homemade achaar?",
    a: `Our mix crushed desi achaar is made from ${ACHAAR.ingredients.join(", ").toLowerCase()}, with no preservatives. It comes in 325 g (${price("Mixed Crushed Pickle 325g Jar")}), 500 g (${price("Mixed Crushed Pickle 500g Jar")}) and 1 kg (${price("Mixed Crushed Pickle 1000g Jar")}) jars, and can be added to any egg order.`,
  },
  {
    q: "Do you supply eggs in bulk to cafés, restaurants and shops?",
    a: "Yes. We supply trays of fresh eggs to cafés, bakeries, restaurants and shops in Lahore, and bulk orders of more than 6 trays to other cities in Punjab and across Pakistan. Send an order request or call us for bulk pricing.",
  },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};
