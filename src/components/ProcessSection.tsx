import {PROCESS_STEPS} from '../data/siteConfig';

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-zinc-200/80 py-20 dark:border-zinc-800/80 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="process-heading"
            className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
            style={{textWrap: 'balance'}}
          >
            How I Work
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            A calm, four-step process built around weekly check-ins, clear written
            milestones, and zero launch-day surprises.
          </p>
        </div>

        <ol className="relative mt-14 grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-4 top-6 w-px bg-zinc-200 dark:bg-zinc-800 lg:bottom-auto lg:left-0 lg:right-0 lg:top-4 lg:h-px lg:w-auto"
          />

          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="relative flex flex-col pl-12 lg:pl-0 lg:pt-12"
            >
              <span className="font-mono tabular-nums absolute left-0 top-0 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 bg-[#FAFAFA] text-xs font-medium text-emerald-700 dark:border-zinc-700 dark:bg-[#0A0A0B] dark:text-emerald-400">
                {step.number}
              </span>

              <div className="flex flex-1 flex-col">
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-500">
                  {step.duration}
                </p>
                <h3 className="font-display mt-1.5 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {step.description}
                </p>
                <p className="mt-auto border-t border-zinc-200/80 pt-3.5 text-xs text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400 lg:mt-5">
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">
                    Deliverable:{' '}
                  </span>
                  {step.deliverable}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
