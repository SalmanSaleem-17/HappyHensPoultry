"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ACHAAR } from "../../lib/data";

/** One achaar product: three photos, three jar sizes, one price that follows the chosen size. */
export default function AchaarShowcase() {
  const [imageIdx, setImageIdx] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(0);
  const size = ACHAAR.sizes[sizeIdx];
  const image = ACHAAR.images[imageIdx];

  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
      {/* Gallery */}
      <div className="lg:col-span-6">
        <div className="relative aspect-square bg-surface-2 border border-border overflow-hidden">
          <Image
            key={image.src}
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
        </div>
        <div className="mt-3 sm:mt-4 grid grid-cols-3 gap-3 sm:gap-4">
          {ACHAAR.images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setImageIdx(i)}
              aria-label={`Show photo ${i + 1}: ${img.alt}`}
              aria-current={i === imageIdx ? "true" : undefined}
              className={`relative aspect-square bg-surface-2 overflow-hidden border-2 transition-colors ${
                i === imageIdx
                  ? "border-accent"
                  : "border-border hover:border-foreground/30"
              }`}
            >
              <Image
                src={img.src}
                alt=""
                fill
                sizes="(max-width: 1024px) 33vw, 15vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="lg:col-span-6 lg:pt-2">
        <div className="text-[10px] uppercase tracking-[0.22em] text-muted font-semibold">
          {ACHAAR.localName}
        </div>
        <h3 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-tight">
          {ACHAAR.name}
        </h3>
        <div className="mt-4 font-display text-2xl sm:text-3xl text-accent">
          {size.price}
          <span className="ml-2 text-sm sm:text-base text-muted font-sans">
            / {size.label} jar
          </span>
        </div>
        <p className="mt-5 text-muted leading-relaxed text-sm sm:text-[15px] max-w-xl">
          {ACHAAR.desc}
        </p>

        {/* Size picker */}
        <fieldset className="mt-7 sm:mt-8">
          <legend className="text-[10px] uppercase tracking-[0.22em] text-muted font-semibold mb-3">
            Jar size
          </legend>
          <div className="grid grid-cols-3 gap-3">
            {ACHAAR.sizes.map((s, i) => (
              <label
                key={s.label}
                className={`cursor-pointer border px-3 py-3 sm:py-4 text-center transition-colors has-focus-visible:ring-2 has-focus-visible:ring-accent ${
                  i === sizeIdx
                    ? "border-accent bg-accent text-surface"
                    : "border-border bg-surface hover:border-foreground/30 text-foreground"
                }`}
              >
                <input
                  type="radio"
                  name="achaar-size"
                  value={s.label}
                  checked={i === sizeIdx}
                  onChange={() => setSizeIdx(i)}
                  className="sr-only"
                />
                <span className="block font-medium text-sm sm:text-base">
                  {s.label}
                </span>
                <span
                  className={`block text-xs sm:text-sm mt-0.5 ${
                    i === sizeIdx ? "text-surface/85" : "text-muted"
                  }`}
                >
                  {s.price}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <Link
          href={`/contact?product=${encodeURIComponent(size.orderName)}`}
          className="mt-7 sm:mt-8 inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-surface text-sm font-medium px-6 py-3.5 rounded-full transition-colors"
        >
          Order the {size.label} jar
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </Link>

        {/* Ingredients */}
        <div className="mt-9 sm:mt-10 pt-6 border-t border-border">
          <div className="text-[10px] uppercase tracking-[0.22em] text-muted font-semibold mb-3">
            Ingredients
          </div>
          <ul className="flex flex-wrap gap-2">
            {ACHAAR.ingredients.map((item) => (
              <li
                key={item}
                className="text-xs sm:text-sm text-foreground border border-border bg-surface rounded-full px-3 py-1.5"
              >
                {item}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-muted">
            {ACHAAR.badges.map((b) => (
              <li key={b} className="inline-flex items-center gap-1.5">
                <span className="text-accent" aria-hidden="true">✓</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
