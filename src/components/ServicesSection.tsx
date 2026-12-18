import {ArrowUpRight, Check} from 'lucide-react';
import {SERVICE_TIERS} from '../data/siteConfig';
import type {ProjectTypeOption} from '../types/portfolio';

interface ServicesSectionProps {
  onSelectService: (projectType: ProjectTypeOption) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-zinc-200/80 py-20 dark:border-zinc-800/80 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="services-heading"
            className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
            style={{textWrap: 'balance'}}
          >
            Services &amp; Pricing
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Transparent starting scopes with predictable milestones. Every package
            includes direct communication, mobile responsiveness, accessibility
            checks, and clean code ownership.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {SERVICE_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col rounded-xl border p-7 transition-colors duration-150 ${
                tier.featured
                  ? 'border-emerald-600/50 bg-white dark:border-emerald-500/50 dark:bg-[#111314]'
                  : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#111113]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  {tier.index}. {tier.timeline}
                </span>
                {tier.featured && (
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">
                    Most popular
                  </span>
                )}
              </div>

              <h3 className="font-display mt-4 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {tier.name}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {tier.tagline}
              </p>

              <div className="mt-6 border-y border-zinc-200 py-5 dark:border-zinc-800">
                <p className="font-mono tabular-nums text-3xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50">
                  {tier.price}
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {tier.priceNote}
                </p>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {tier.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-snug text-zinc-700 dark:text-zinc-300"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectService(tier.projectType)}
                className={`mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                  tier.featured
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400'
                    : 'border border-zinc-300 bg-transparent text-zinc-900 hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900'
                }`}
              >
                {tier.ctaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
