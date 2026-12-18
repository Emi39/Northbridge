import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {useState} from 'react';
import {SITE_CONFIG, TRUST_STATS} from '../data/siteConfig';

interface HeroSectionProps {
  onStartProject: () => void;
}

export function HeroSection({onStartProject}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-12 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                <span>{SITE_CONFIG.location}</span>
                <span className="mx-2 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-emerald-700 dark:text-emerald-400">
                  {SITE_CONFIG.availability}
                </span>
              </p>

              <h1
                className="font-display mt-5 text-[clamp(2.2rem,3.8vw,3.45rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-zinc-950 dark:text-zinc-50"
                style={{textWrap: 'balance'}}
              >
                Websites built to win trust and turn visitors into booked clients.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                {SITE_CONFIG.brandFull} partners with small businesses and startups
                to ship fast, high-converting marketing sites, online stores, and
                custom web apps—directly with the developer building your product.
              </p>
            </div>

            <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-600 px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 sm:w-auto"
              >
                Book a Call / Start a Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#work"
                className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-transparent px-5 py-3 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 sm:w-auto"
              >
                View Selected Work
                <ArrowDownRight className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 lg:h-full lg:min-h-[380px]">
              {!imageError ? (
                <img
                  src={SITE_CONFIG.heroImage}
                  alt={SITE_CONFIG.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-900 via-zinc-800 to-emerald-950 p-8 text-zinc-100">
                  <span className="font-mono text-xs text-emerald-400">
                    {SITE_CONFIG.brandFull}
                  </span>
                  <p className="font-display max-w-sm text-2xl font-semibold leading-snug">
                    Editorial design, clean engineering, measurable conversion lifts.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          aria-label="Key studio metrics"
          className="mt-14 grid grid-cols-1 gap-8 border-t border-zinc-200/90 pt-8 dark:border-zinc-800/90 sm:grid-cols-3"
        >
          {TRUST_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-mono tabular-nums text-3xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
                {stat.value}
              </span>
              <span className="text-sm font-medium text-zinc-900 dark:text-zinc-200">
                {stat.label}
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-500">
                {stat.context}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
