import {useState} from 'react';
import {SITE_CONFIG, TECH_STACK} from '../data/siteConfig';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-zinc-200/80 py-20 dark:border-zinc-800/80 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="aspect-square w-full max-w-md overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              {!imageError ? (
                <img
                  src={SITE_CONFIG.founderPortrait}
                  alt={SITE_CONFIG.founderPortraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-zinc-800 to-zinc-950 p-8 text-zinc-100">
                  <span className="font-display text-3xl font-semibold">
                    {SITE_CONFIG.founderName}
                  </span>
                  <span className="mt-1 text-sm text-zinc-400">
                    {SITE_CONFIG.founderRole}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 text-sm">
              <p className="font-display font-semibold text-zinc-950 dark:text-zinc-50">
                {SITE_CONFIG.founderName}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {SITE_CONFIG.founderRole} · {SITE_CONFIG.location}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2
              id="about-heading"
              className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              Senior execution without the agency layers.
            </h2>

            <div className="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              <p>
                I started {SITE_CONFIG.brandFull} to give growing businesses direct
                access to thoughtful design and production-grade engineering—without
                getting handed off to junior teams after the kickoff call.
              </p>
              <p>
                Clients stay because communication is plain-spoken, timelines hold
                up, and every site is built to stay fast and maintainable long after
                launch. You get weekly preview links, clear documentation, and full
                ownership of your domain, CMS, and source code.
              </p>
            </div>

            <div className="mt-10 border-t border-zinc-200 pt-8 dark:border-zinc-800">
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                Core Tools &amp; Capabilities
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                {TECH_STACK.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-lg border border-zinc-200/90 bg-white p-4 dark:border-zinc-800/90 dark:bg-[#111113]"
                  >
                    <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      {tool.category}
                    </p>
                    <p className="font-display mt-1 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {tool.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {tool.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
