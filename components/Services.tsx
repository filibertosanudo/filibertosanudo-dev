import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionary";

/**
 * What I can build for a business, tied to the live demos above, and how a
 * project runs. Written for a business owner, not for a recruiter.
 */
export default function Services({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const s = dict.servicesSection;

  return (
    <section
      id="servicios"
      className="border-t border-ash bg-bg-subtle px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-[104px]"
    >
      <div className="mx-auto max-w-[1000px]">
        <p className="mb-6 font-mono text-[13px] font-medium uppercase tracking-[0.04em] text-ink-muted">
          {s.eyebrow}
        </p>
        <h2 className="max-w-[720px] text-[30px] sm:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-ink text-balance">
          {s.title}
        </h2>
        <p className="mt-5 max-w-[640px] text-lg leading-[1.6] text-ink-muted text-pretty">{s.intro}</p>

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {s.offers.map((offer, i) => (
            <li key={offer.title} className="flex flex-col rounded-[14px] border border-ash bg-white p-6">
              <span className="font-mono text-xs font-semibold text-navy" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl font-semibold leading-[1.3] tracking-[-0.01em] text-ink">{offer.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-ink-muted text-pretty">{offer.body}</p>
              <div className="mt-5 border-t border-ash pt-4">
                <p className="text-[20px] font-semibold tracking-[-0.01em] text-ink">{offer.price}</p>
                <p className="mt-1 text-[14px] leading-[1.55] text-ink-muted text-pretty">{offer.priceDetail}</p>
              </div>
              {offer.examples.length > 0 && (
                <p className="mt-auto pt-5 text-[14px] text-ink-muted">
                  {s.examplesLabel}{" "}
                  {offer.examples.map((ex, j) => (
                    <span key={ex.slug}>
                      {j > 0 && (j === offer.examples.length - 1 ? ` ${s.andWord} ` : ", ")}
                      <Link
                        href={`/${lang}/proyectos/${ex.slug}`}
                        className="font-medium text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
                      >
                        {ex.name}
                      </Link>
                    </span>
                  ))}
                </p>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-[14px] border border-cream-border bg-cream p-6 sm:p-7">
          <h3 className="text-[17px] font-semibold text-ink">{s.pricingTitle}</h3>
          <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 md:grid-cols-2">
            {s.pricingNotes.map((note) => (
              <li key={note} className="flex gap-3 text-[15px] leading-[1.55] text-ink text-pretty">
                <svg viewBox="0 0 16 16" className="mt-[5px] size-4 shrink-0 text-navy" aria-hidden="true">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {note}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="mt-16 font-mono text-xs font-semibold uppercase tracking-[0.05em] text-ink">
          {s.processTitle}
        </h3>
        <ol className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {s.steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-navy pt-4">
              <span className="font-mono text-xs font-semibold text-navy" aria-hidden="true">
                {i + 1}
              </span>
              <p className="mt-1 font-semibold text-ink">{step.title}</p>
              <p className="mt-2 text-[15px] leading-[1.55] text-ink-muted text-pretty">{step.body}</p>
            </li>
          ))}
        </ol>

        <a
          href="#contacto"
          className="mt-12 inline-flex items-center gap-[10px] rounded-[10px] bg-navy px-[26px] py-[15px] text-base font-semibold text-white transition hover:-translate-y-px hover:bg-navy-hover"
        >
          {s.cta}
          <span className="font-mono text-[15px]" aria-hidden="true">
            &rarr;
          </span>
        </a>
      </div>
    </section>
  );
}
