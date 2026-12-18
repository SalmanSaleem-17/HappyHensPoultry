import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { IMG } from "../lib/data";
import {
  JsonLd,
  SITE_NAME,
  SITE_URL,
  baseOpenGraph,
  businessJsonLd,
  websiteJsonLd,
} from "../lib/seo";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const DESCRIPTION =
  "Order organic, free-range brown eggs and homemade desi achaar online in Lahore. Farm-fresh eggs from Lohmann hens raised in open sheds on organic feed — rich in Omega-3, Vitamin D and protein. Home delivery across Lahore; bulk orders to all of Pakistan.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Organic Free-Range Eggs in Lahore | Happy Hens Poultry Farm",
    template: "%s | Happy Hens Poultry Farm",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "organic eggs Lahore",
    "free range eggs Lahore",
    "brown eggs Lahore",
    "organic eggs home delivery Lahore",
    "egg tray price Lahore",
    "fresh eggs delivery Lahore",
    "omega 3 eggs Pakistan",
    "organic eggs Pakistan",
    "free range eggs Pakistan",
    "desi anday alternative",
    "bulk eggs supplier Lahore",
    "homemade achaar Lahore",
    "mango achar online Pakistan",
    "mix achaar",
    "Happy Hens Poultry Farm",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "food",
  alternates: { canonical: "/" },
  openGraph: {
    ...baseOpenGraph,
    url: "/",
    title: "Organic Free-Range Eggs in Lahore | Happy Hens Poultry Farm",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Organic Free-Range Eggs in Lahore | Happy Hens Poultry Farm",
    description: DESCRIPTION,
    images: [IMG.eggsTray],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, email: true, address: false },
};

const noFlashScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-PK"
      data-theme="light"
      suppressHydrationWarning
      className={`${poppins.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-hidden">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-full focus:bg-accent focus:text-surface focus:px-5 focus:py-3 focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        <JsonLd data={businessJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
