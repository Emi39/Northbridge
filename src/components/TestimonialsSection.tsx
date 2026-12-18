import {TESTIMONIALS} from '../data/siteConfig';

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-b border-zinc-200/80 py-20 dark:border-zinc-800/80 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-xl">
          <h2
            id="testimonials-heading"
            className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
            style={{textWrap: 'balance'}}
          >
            What Clients Say
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Feedback from founders, directors, and operations leads after launch.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-[#111113]"
            >
              <div>
                <p className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {item.outcome}
                </p>
                <blockquote className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-zinc-200/80 pt-4 dark:border-zinc-800/80">
                <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {item.role} · {item.company}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
