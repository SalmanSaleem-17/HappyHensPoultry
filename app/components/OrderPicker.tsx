"use client";

import Image from "next/image";
import {
  CATALOG,
  MAX_QUANTITY,
  PRODUCTS,
  formatPKR,
  qtyField,
  type CategoryId,
  type OrderItems,
  type Product,
} from "../../lib/order";
import { ACHAAR, PRODUCTS as EGG_CARDS } from "../../lib/data";

/** Product photo per order item: egg box shots, and the achaar jar for every jar size. */
const IMAGES: Partial<Record<Product, string>> = Object.fromEntries([
  ...EGG_CARDS.map((p) => [p.orderName, p.imageClosed]),
  ...ACHAAR.sizes.map((s) => [s.orderName, ACHAAR.images[0].src]),
]);

/**
 * "Choose your products": a tab per category (Eggs / Achaar) and a row per
 * size with Add or a − n + stepper. Items stay in the order when switching tabs.
 * Every quantity is submitted as a hidden `qty:<product>` field.
 */
export default function OrderPicker({
  tab,
  onTab,
  items,
  onQuantity,
}: {
  tab: CategoryId;
  onTab: (id: CategoryId) => void;
  items: OrderItems;
  onQuantity: (p: Product, n: number) => void;
}) {
  const active = CATALOG.find((c) => c.id === tab) ?? CATALOG[0];

  return (
    <div>
      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="Product type"
        className="grid grid-cols-2 rounded-lg border border-border-strong overflow-hidden"
      >
        {CATALOG.map((c) => {
          const on = c.id === active.id;
          const count = c.items.reduce((n, i) => n + (items[i.name] ?? 0), 0);
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={on}
              aria-controls={`panel-${c.id}`}
              onClick={() => onTab(c.id)}
              className={`relative py-2.5 sm:py-3 px-3 text-sm sm:text-[15px] font-medium transition-colors inline-flex items-center justify-center gap-2 ${
                on
                  ? "bg-accent text-surface"
                  : "bg-surface text-foreground hover:bg-surface-2"
              }`}
            >
              {c.label}
              {count > 0 && (
                <span
                  className={`min-w-5 h-5 px-1.5 rounded-full text-[11px] font-semibold inline-flex items-center justify-center tabular-nums ${
                    on ? "bg-surface text-accent" : "bg-accent text-surface"
                  }`}
                  aria-label={`${count} in order`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Sizes in the active category */}
      <ul
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        className="mt-3 rounded-xl border border-border-strong overflow-hidden divide-y divide-border"
      >
        {active.items.map((item) => {
          const n = items[item.name] ?? 0;
          const img = IMAGES[item.name];
          return (
            <li
              key={item.name}
              className={`flex items-center gap-3 sm:gap-5 px-3 sm:px-5 py-3 sm:py-3.5 transition-colors ${
                n > 0 ? "bg-accent-soft" : "bg-surface"
              }`}
            >
              {img && (
                <span className="relative shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-md overflow-hidden bg-surface-2">
                  <Image src={img} alt="" fill sizes="56px" className="object-cover" />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-foreground text-[15px] sm:text-base leading-tight">
                  {item.title}
                  {item.sub && (
                    <span className="font-normal text-muted text-xs sm:text-sm">
                      {" "}
                      · {item.sub}
                    </span>
                  )}
                </div>
                <div className="font-display text-lg sm:text-xl text-accent font-medium mt-1 leading-none lining-nums tabular-nums">
                  {formatPKR(item.price)}
                </div>
              </div>
              <div className="shrink-0">
                {n === 0 ? (
                  <button
                    type="button"
                    onClick={() => onQuantity(item.name, 1)}
                    aria-label={`Add ${item.name}`}
                    className="h-9 sm:h-10 px-4 sm:px-5 rounded-full border border-accent text-accent bg-surface hover:bg-accent hover:text-surface text-sm sm:text-[15px] font-medium transition-colors inline-flex items-center gap-1.5"
                  >
                    <span aria-hidden="true" className="text-lg leading-none">+</span>
                    Add
                  </button>
                ) : (
                  <Stepper
                    label={item.name}
                    value={n}
                    onChange={(v) => onQuantity(item.name, v)}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {/* Quantities for every product, whichever tab is showing */}
      {PRODUCTS.map((p) => (
        <input key={p} type="hidden" name={qtyField(p)} value={items[p] ?? 0} />
      ))}
    </div>
  );
}

function Stepper({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  const btn =
    "w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center text-lg leading-none text-foreground hover:text-accent disabled:opacity-40 transition-colors";
  return (
    <div className="inline-flex items-center rounded-full border border-accent bg-surface">
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.max(0, value - 1))}
        aria-label={value === 1 ? `Remove ${label}` : `One less ${label}`}
      >
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={MAX_QUANTITY}
        value={value}
        onFocus={(e) => e.target.select()}
        onChange={(e) => {
          const v = Math.floor(Number(e.target.value));
          onChange(Number.isFinite(v) ? Math.min(MAX_QUANTITY, Math.max(0, v)) : 0);
        }}
        aria-label={`Quantity of ${label}`}
        className="w-8 sm:w-9 h-9 sm:h-10 text-center bg-transparent text-foreground font-semibold text-base tabular-nums focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        className={btn}
        onClick={() => onChange(Math.min(MAX_QUANTITY, value + 1))}
        disabled={value >= MAX_QUANTITY}
        aria-label={`One more ${label}`}
      >
        +
      </button>
    </div>
  );
}
