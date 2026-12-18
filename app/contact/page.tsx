import Image from "next/image";
import type { Metadata } from "next";
import { baseOpenGraph } from "../../lib/seo";
import ContactForm from "../components/ContactForm";
import { ACHAAR, CONTACT, IMG } from "../../lib/data";

export const metadata: Metadata = {
  title: "Order Eggs Online in Lahore — Home Delivery",
  description:
    `Order organic free-range eggs and homemade desi achaar online for home delivery in Lahore. Choose your trays and jars, pay cash on delivery or by bank transfer. Call or WhatsApp ${CONTACT.phone2}.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    ...baseOpenGraph,
    url: "/contact",
    title: "Order Eggs Online in Lahore | Happy Hens Poultry Farm",
    description:
      "Organic free-range eggs and homemade desi achaar, delivered to your door in Lahore.",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // "Order this size / jar" buttons link here with ?product=<name>.
  const { product } = await searchParams;
  const initialProduct = typeof product === "string" ? product : undefined;

  return (
    <section className="relative pt-10 sm:pt-14 lg:pt-16 pb-16 sm:pb-20 lg:pb-24 bg-background">
      <div className="max-w-350 mx-auto px-5 sm:px-8 lg:px-12">
        {/*
          Mobile order: heading → form → photo & contact card.
          Desktop: heading, photo and card on the left; the form spans the right.
        */}
        <div className="grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-8 sm:gap-10 lg:gap-x-10 xl:gap-x-14 lg:gap-y-8 items-start">
          <div className="lg:col-span-5 xl:col-span-4 lg:row-start-1 lg:pt-10">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] font-medium text-foreground leading-[1.08] tracking-tight">
              <span className="whitespace-nowrap">From our farm</span>
              <br />
              <span className="italic">
                to <span className="text-accent">your door</span>
              </span>
            </h1>
            <p className="mt-4 sm:mt-5 text-muted text-base sm:text-lg leading-relaxed max-w-md">
              Order organic free-range eggs and homemade desi achaar online —
              delivered fresh anywhere in Lahore, usually the same or next day.
            </p>
          </div>

          <div className="lg:col-span-7 xl:col-span-8 lg:col-start-6 xl:col-start-5 lg:row-start-1 lg:row-span-2">
            <ContactForm key={initialProduct ?? ""} initialProduct={initialProduct} />
          </div>

          <aside className="lg:col-span-5 xl:col-span-4 lg:row-start-2 space-y-6 sm:space-y-8">
            {/* Eggs photo with the achaar jar tucked into the corner */}
            <div className="relative">
              <div className="relative aspect-4/5 sm:aspect-4/3 lg:aspect-4/5 rounded-2xl overflow-hidden border border-border bg-surface-2">
                <Image
                  src={IMG.eggsTray}
                  alt="Fresh free-range brown eggs in a tray"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 right-4 sm:right-6 w-28 sm:w-32 aspect-square rounded-xl overflow-hidden border-4 border-background shadow-lg bg-surface-2">
                <Image
                  src={ACHAAR.images[1].src}
                  alt={ACHAAR.images[1].alt}
                  fill
                  sizes="128px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
              <h2 className="font-display text-3xl font-medium text-foreground">
                Contact us
              </h2>
              <ul className="mt-5 divide-y divide-border">
                <ContactRow icon={<PhoneIcon />} href={`tel:${CONTACT.phone2Raw}`}>
                  {CONTACT.phone2}
                </ContactRow>
                <ContactRow icon={<MailIcon />} href={`mailto:${CONTACT.email}`}>
                  <span className="[overflow-wrap:anywhere]">{CONTACT.email}</span>
                </ContactRow>
                <ContactRow icon={<ClockIcon />}>{CONTACT.hours}</ContactRow>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  href,
  children,
}: {
  icon: React.ReactNode;
  href?: string;
  children: React.ReactNode;
}) {
  const body = (
    <>
      <span className="shrink-0 w-11 h-11 rounded-full bg-accent-soft text-accent flex items-center justify-center">
        {icon}
      </span>
      <span className="min-w-0 text-[15px] text-foreground">{children}</span>
    </>
  );
  return (
    <li className="py-3.5 first:pt-0 last:pb-0">
      {href ? (
        <a href={href} className="flex items-center gap-4 hover:text-accent transition-colors group">
          {body}
        </a>
      ) : (
        <div className="flex items-center gap-4">{body}</div>
      )}
    </li>
  );
}

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function PhoneIcon() {
  return (
    <svg {...iconProps}>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72a2 2 0 011.72 2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}
