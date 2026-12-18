import { FAQ } from "../../lib/seo";

/** Frequently asked questions. Native <details> works without JavaScript and with screen readers. */
export default function Faq() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {FAQ.map((f, i) => (
        <details key={f.q} className="group py-1" open={i === 0}>
          <summary className="flex items-center justify-between gap-6 cursor-pointer list-none py-5 sm:py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-medium text-foreground leading-snug group-hover:text-accent transition-colors">
              {f.q}
            </h3>
            <span
              aria-hidden="true"
              className="shrink-0 w-9 h-9 rounded-full border border-border-strong flex items-center justify-center text-accent text-xl leading-none transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="pb-6 -mt-1 text-muted text-[15px] sm:text-base leading-relaxed max-w-3xl">
            {f.a}
          </p>
        </details>
      ))}
    </div>
  );
}
