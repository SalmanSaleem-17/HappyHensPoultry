import type { Metadata } from "next";
import { baseOpenGraph } from "../../lib/seo";
import { BLOG } from "../../lib/data";
import BlogList from "./BlogList";

export const metadata: Metadata = {
  title: "Egg Nutrition & Farm Blog",
  description:
    "Why brown free-range eggs are better, egg protein and nutrition facts, recipes like anda paratha, and field notes from our farm — from Happy Hens Poultry Farm.",
  alternates: { canonical: "/blog" },
  openGraph: {
    ...baseOpenGraph,
    url: "/blog",
    title: "Egg Nutrition & Farm Blog | Happy Hens Poultry Farm",
    description:
      "Egg nutrition facts, recipes and field notes from our free-range farm.",
  },
};

export default function BlogPage() {
  return (
    <>
      {/* HERO — compact, top-aligned, breathes with the navbar */}
      <section className="relative pt-8 sm:pt-12 lg:pt-16 pb-10 sm:pb-14 lg:pb-16 hero-bg overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-20 w-96 h-96 bg-highlight/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-350 mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-[10px] uppercase tracking-[0.28em] text-accent font-semibold mb-4 sm:mb-5">
            ✦ No. 01 — From the Coop
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium text-foreground leading-[0.98] tracking-tight text-balance max-w-4xl">
            Stories &amp;{" "}
            <span className="italic text-accent">field notes.</span>
          </h1>
          <p className="mt-5 sm:mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
            Recipes, nutrition science, packing-line behind-the-scenes, and
            the occasional Anda Paratha philosophy — straight from our farm
            in Jhang Sadar.
          </p>
        </div>
      </section>

      <BlogList posts={BLOG} />
    </>
  );
}
