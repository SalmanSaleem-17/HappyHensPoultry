"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitContact, type FormState } from "../actions";
import OrderPicker from "./OrderPicker";
import {
  BANK,
  CATALOG,
  CITY_GROUPS,
  LOCAL_CITY,
  MAX_RECEIPT_BYTES,
  PAYMENT_METHODS,
  PRODUCTS,
  RECEIPT_ACCEPT,
  deliveryProblem,
  formatPKR,
  orderTotal,
  type CategoryId,
  type OrderItems,
  type PaymentMethod,
  type Product,
} from "../../lib/order";

const initial: FormState = { status: "idle", message: "" };

const labelClass = "block text-sm font-semibold text-foreground mb-1.5";
const inputClass =
  "w-full rounded-lg border border-border-strong bg-field px-3.5 py-2.5 text-[15px] text-foreground placeholder:text-subtle focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors";
const sectionTitle = "text-lg sm:text-xl font-semibold text-foreground";

/** Cities outside Lahore, grouped as in the full list. */
const OTHER_CITY_GROUPS = CITY_GROUPS.map((g) => ({
  label: g.label,
  cities: g.cities.filter((c) => c !== LOCAL_CITY),
})).filter((g) => g.cities.length > 0);

/** Short receipt names, e.g. "2× Dozen eggs", "1× 500 g Jar achaar". */
const SHORT_NAME = Object.fromEntries(
  CATALOG.flatMap((c) =>
    c.items.map((i) => [
      i.name,
      `${i.title} ${c.id === "eggs" ? "eggs" : "achaar"}`,
    ])
  )
) as Record<Product, string>;

/** Today's date as YYYY-MM-DD in the visitor's local time zone. */
function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Starting order when the visitor came from an "Order this size / jar" link. */
function initialOrder(product?: string) {
  const cat = CATALOG.find((c) => c.items.some((i) => i.name === product));
  return cat
    ? { tab: cat.id, items: { [product as Product]: 1 } as OrderItems }
    : { tab: CATALOG[0].id as CategoryId, items: {} as OrderItems };
}

export default function ContactForm({
  initialProduct,
}: {
  initialProduct?: string;
}) {
  const [state, formAction, pending] = useActionState(submitContact, initial);
  const [payment, setPayment] = useState<PaymentMethod>(PAYMENT_METHODS[0]);
  const [receiptError, setReceiptError] = useState("");
  const [outside, setOutside] = useState(false);
  const [otherCity, setOtherCity] = useState("");
  const [showNote, setShowNote] = useState(false);
  const [tab, setTab] = useState<CategoryId>(() => initialOrder(initialProduct).tab);
  const [items, setItems] = useState<OrderItems>(
    () => initialOrder(initialProduct).items
  );

  const city = outside ? otherCity : LOCAL_CITY;
  const lines = PRODUCTS.filter((p) => (items[p] ?? 0) > 0);
  const hasItems = lines.length > 0;
  const total = orderTotal(items);
  const deliveryWarning = hasItems ? deliveryProblem(city, items) : null;

  function setQuantity(p: Product, n: number) {
    setItems((prev) => ({ ...prev, [p]: n }));
  }

  // React resets the form after a successful submit; clear our state to match.
  const [seenState, setSeenState] = useState(state);
  if (state !== seenState) {
    setSeenState(state);
    if (state.status === "success") {
      setItems({});
      setOutside(false);
      setOtherCity("");
      setShowNote(false);
    }
  }

  // Applied after mount so server and client markup match during hydration.
  const dateRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = todayISO();
  }, []);

  function checkReceipt(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file && file.size > MAX_RECEIPT_BYTES) {
      setReceiptError("That file is over 5 MB. Please choose a smaller image.");
      e.target.value = "";
    } else {
      setReceiptError("");
    }
  }

  return (
    <form
      action={formAction}
      className="relative rounded-2xl border border-border bg-surface p-5 sm:p-8 lg:p-10 shadow-[0_1px_2px_rgb(var(--shadow-color)/0.04),0_12px_32px_-12px_rgb(var(--shadow-color)/0.12)]"
    >
      {/* Honeypot — hidden from humans, bots tend to fill it */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-0 top-0 h-0 w-0 overflow-hidden opacity-0"
      />

      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground leading-tight tracking-tight">
        Request an order
      </h2>
      <p className="mt-2 text-muted text-[15px] sm:text-base">
        We&apos;ll confirm delivery and availability after you submit.
      </p>

      {/* DELIVERY CITY */}
      <div className="mt-6 sm:mt-7">
        <div className={labelClass}>Delivery city</div>
        {!outside ? (
          <>
            <input type="hidden" name="city" value={LOCAL_CITY} />
            <div className="rounded-xl bg-accent-soft border border-accent/15 px-4 sm:px-5 py-4 flex items-center gap-4">
              <PinIcon />
              <div>
                <div className="text-lg sm:text-xl font-semibold text-foreground leading-tight">
                  Lahore only
                </div>
                <div className="text-[15px] text-foreground/80 mt-0.5">
                  We deliver any order size in Lahore.
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOutside(true)}
              className="mt-2.5 text-sm text-muted hover:text-accent transition-colors"
            >
              Outside Lahore?{" "}
              <span className="underline underline-offset-2">
                Bulk orders of more than 6 trays
              </span>
            </button>
          </>
        ) : (
          <>
            <div className="rounded-xl bg-highlight-soft border border-highlight/25 px-4 sm:px-5 py-4 flex items-start gap-4">
              <PinIcon className="text-highlight mt-1" />
              <div className="flex-1 min-w-0">
                <div className="text-lg font-semibold text-foreground leading-tight">
                  Other cities
                </div>
                <div className="text-[15px] text-foreground/80 mt-0.5">
                  Orders of more than 6 trays (30 eggs each). Achaar can come
                  along on the same order.
                </div>
                <label htmlFor="city" className="sr-only">
                  Your city
                </label>
                <select
                  id="city"
                  name="city"
                  required
                  value={otherCity}
                  onChange={(e) => setOtherCity(e.target.value)}
                  className={`${inputClass} mt-3`}
                >
                  <option value="" disabled>
                    Choose your city
                  </option>
                  {OTHER_CITY_GROUPS.map((g) => (
                    <optgroup key={g.label} label={g.label}>
                      {g.cities.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setOutside(false);
                setOtherCity("");
              }}
              className="mt-2.5 text-sm text-muted hover:text-accent transition-colors"
            >
              ← <span className="underline underline-offset-2">Deliver in Lahore instead</span>
            </button>
          </>
        )}
      </div>

      {/* PRODUCTS */}
      <div className="mt-7 sm:mt-8">
        <h3 className={`${sectionTitle} mb-3`}>Choose your products</h3>
        <OrderPicker tab={tab} onTab={setTab} items={items} onQuantity={setQuantity} />
        {deliveryWarning && (
          <p
            role="alert"
            className="mt-3 rounded-lg text-sm border border-highlight/40 bg-highlight-soft text-foreground px-4 py-3"
          >
            {deliveryWarning}
          </p>
        )}
      </div>

      {/* DELIVERY DETAILS */}
      <div className="mt-7 sm:mt-8">
        <h3 className={`${sectionTitle} mb-3`}>Delivery details</h3>
        <div className="grid sm:grid-cols-2 gap-x-5 gap-y-4">
          <Field
            label="Full name"
            name="name"
            type="text"
            placeholder="Your full name"
            autoComplete="name"
            required
          />
          <Field
            label="Mobile number"
            name="phone"
            type="tel"
            placeholder="+92 300 0000000"
            autoComplete="tel"
            required
          />
          <Field
            label="Email (optional)"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
          <div>
            <label htmlFor="deliveryDate" className={labelClass}>
              Preferred delivery date<Req />
            </label>
            <input
              id="deliveryDate"
              name="deliveryDate"
              type="date"
              required
              ref={dateRef}
              className={`${inputClass} scheme-light dark:scheme-dark`}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="address" className={labelClass}>
              Delivery address<Req />
            </label>
            <textarea
              id="address"
              name="address"
              rows={2}
              required
              autoComplete="street-address"
              placeholder="House / shop no., street, area, nearest landmark"
              className={`${inputClass} resize-none`}
            />
          </div>
        </div>

        {showNote ? (
          <div className="mt-4">
            <label htmlFor="notes" className={labelClass}>
              Delivery note
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              autoFocus
              placeholder="Preferred delivery time, gate instructions, anything else we should know"
              className={`${inputClass} resize-none`}
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowNote(true)}
            className="mt-3.5 inline-flex items-center gap-2 text-sm text-accent hover:text-accent-hover transition-colors"
          >
            <span aria-hidden="true" className="text-base leading-none">+</span>
            <span className="underline underline-offset-2">Add a delivery note</span>
          </button>
        )}
      </div>

      {/* PAYMENT */}
      <fieldset className="mt-6">
        <legend className="sr-only">Payment method</legend>
        <div className="flex flex-wrap gap-x-10 gap-y-3">
          {PAYMENT_METHODS.map((m) => (
            <label
              key={m}
              className="inline-flex items-center gap-3 text-base text-foreground cursor-pointer"
            >
              <input
                type="radio"
                name="payment"
                value={m}
                required
                checked={payment === m}
                onChange={() => setPayment(m)}
                className="h-5 w-5 accent-accent"
              />
              {m === "Bank Transfer" ? "Bank transfer" : m}
            </label>
          ))}
        </div>
      </fieldset>

      {payment === "Bank Transfer" && (
        <div className="mt-4 rounded-xl border border-border bg-background p-4 sm:p-5 space-y-4">
          <p className="text-sm text-muted leading-relaxed">
            Transfer to the account below. If you have already paid, attach a
            screenshot of the receipt. Otherwise we&apos;ll confirm the total
            first and you can send the receipt on WhatsApp.
          </p>
          <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-[14px]">
            <BankRow label="Bank">
              {BANK.bank}, {BANK.branch}
            </BankRow>
            <BankRow label="Account title">{BANK.title}</BankRow>
            <BankRow label="Account number">
              <span className="font-mono tracking-wide">{BANK.accountNumber}</span>
            </BankRow>
            <BankRow label="IBAN">
              <span className="font-mono tracking-wide break-all">{BANK.iban}</span>
            </BankRow>
          </dl>
          <div>
            <label htmlFor="receipt" className={labelClass}>
              Payment receipt (optional)
            </label>
            <input
              id="receipt"
              name="receipt"
              type="file"
              accept={RECEIPT_ACCEPT}
              onChange={checkReceipt}
              className="block w-full text-[14px] text-foreground file:mr-4 file:rounded-full file:border file:border-border file:bg-surface file:px-4 file:py-2 file:text-sm file:font-medium file:text-accent hover:file:border-accent file:cursor-pointer"
            />
            <p className="mt-1.5 text-xs text-muted">
              JPG, PNG, WebP or PDF, up to 5 MB.
            </p>
            {receiptError && (
              <p className="mt-1 text-xs text-red-700 dark:text-red-300">{receiptError}</p>
            )}
          </div>
        </div>
      )}

      {/* SUBTOTAL */}
      <div className="mt-6 pt-5 border-t border-border flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="text-lg sm:text-xl font-semibold text-foreground">
            Items subtotal
          </div>
          {hasItems && (
            <div className="mt-1 text-sm text-foreground/80">
              {lines.map((p) => `${items[p]}× ${SHORT_NAME[p]}`).join(" · ")}
            </div>
          )}
          <div className="mt-0.5 text-sm text-muted">
            {hasItems
              ? "Delivery charges confirmed separately"
              : "Add eggs or achaar above to see your total"}
          </div>
        </div>
        <div
          className="shrink-0 font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-accent leading-none lining-nums tabular-nums"
          aria-live="polite"
        >
          {formatPKR(total)}
        </div>
      </div>

      {state.status !== "idle" && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-5 rounded-lg px-4 py-3 text-sm border ${
            state.status === "success"
              ? "bg-accent-soft text-accent border-accent/30"
              : "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/50 dark:text-red-200 dark:border-red-800"
          }`}
        >
          {state.message}
        </div>
      )}

      <button
        type="submit"
        disabled={pending || !hasItems || !!deliveryWarning}
        className="mt-5 w-full inline-flex items-center justify-center gap-2.5 rounded-lg bg-accent hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed text-surface text-base sm:text-lg font-semibold px-6 py-3.5 sm:py-4 transition-colors"
      >
        {pending ? (
          <>
            <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="50 100" strokeLinecap="round" />
            </svg>
            Sending…
          </>
        ) : (
          <>
            Send order request
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}

function PinIcon({ className = "text-accent" }: { className?: string }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
    </svg>
  );
}

function Req() {
  return <span className="text-accent ml-0.5">*</span>;
}

function BankRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-xs font-semibold text-muted mb-0.5">{label}</dt>
      <dd className="text-foreground">{children}</dd>
    </div>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
        {required && <Req />}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputClass}
      />
    </div>
  );
}
