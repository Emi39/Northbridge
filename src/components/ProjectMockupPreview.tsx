import {Check, FileText, ShoppingBag} from 'lucide-react';

interface ProjectMockupPreviewProps {
  variant: 'alder-loom' | 'clearbook-portal';
  compact?: boolean;
}

export function ProjectMockupPreview({
  variant,
  compact = false,
}: ProjectMockupPreviewProps) {
  if (variant === 'alder-loom') {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-[#151513] p-5 text-stone-100 sm:p-6"
      >
        <div className="flex items-center justify-between border-b border-stone-800 pb-3 text-[11px] text-stone-400">
          <span className="font-display text-xs font-semibold tracking-wide text-stone-100">
            Alder &amp; Loom
          </span>
          <div className="flex items-center gap-3">
            <span>Bedding</span>
            <span>Ceramics</span>
            <span className="inline-flex items-center gap-1 text-stone-200">
              <ShoppingBag className="h-3 w-3" />
              Bag (2)
            </span>
          </div>
        </div>

        <div className={`grid min-h-0 flex-1 items-center gap-4 py-3 ${compact ? 'grid-cols-12' : 'grid-cols-12 sm:gap-6'}`}>
          <div className="col-span-7 flex flex-col justify-center">
            <span className="text-[10px] font-medium text-emerald-400">
              Complete Room Bundle
            </span>
            <p className="font-display mt-1 text-lg font-semibold leading-tight text-stone-50 sm:text-xl">
              Washed Linen Duvet Set
            </p>
            <p className="mt-1.5 max-w-sm text-[11px] leading-relaxed text-stone-400">
              Save 15% when paired with two stone pillowcases and matching fitted sheet.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-full border border-stone-500 bg-[#D7CFC3]" />
              <span className="h-3.5 w-3.5 rounded-full border border-stone-700 bg-[#6B705C]" />
              <span className="h-3.5 w-3.5 rounded-full border border-stone-700 bg-[#3B3936]" />
              <span className="ml-1 font-mono tabular-nums text-[11px] text-stone-300">
                $268 CAD
              </span>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-center gap-2">
            <div className="rounded-lg border border-stone-700/80 bg-[#1F1F1B] p-2.5">
              <div className="h-20 w-full rounded bg-gradient-to-br from-stone-300 via-stone-400 to-stone-600 opacity-90 sm:h-24" />
              <div className="mt-2 flex items-center justify-between text-[10px]">
                <span className="text-stone-200">Duvet Cover</span>
                <span className="font-mono tabular-nums text-stone-400">$195</span>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[10px] text-emerald-300">
              <span>Bundle applied</span>
              <span className="font-mono tabular-nums">-$47</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-stone-800 pt-2.5 text-[10px] text-stone-500">
          <span>Free shipping across Canada</span>
          <span className="font-mono tabular-nums text-stone-300">LCP 0.9s</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-[#0F1114] p-5 text-zinc-100 sm:p-6"
    >
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-500/15 text-emerald-400">
            <FileText className="h-3 w-3" />
          </span>
          <span className="font-display text-xs font-semibold text-zinc-100">
            Clearbook Portal
          </span>
        </div>
        <span className="font-mono tabular-nums text-[10px] text-zinc-400">
          Q4 Intake · 4 of 5 complete
        </span>
      </div>

      <div className="my-auto flex flex-col gap-2.5 py-4">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
          <div className="h-full w-4/5 rounded-full bg-emerald-500" />
        </div>

        <div className="mt-2 space-y-2">
          {[
            {label: 'Corporate registration & EIN', state: 'Verified', done: true},
            {label: 'Prior-year financial statements', state: 'Verified', done: true},
            {label: 'Payroll summary export', state: 'Uploaded', done: true},
            {label: 'Advisory engagement agreement', state: 'Needs review', done: false},
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border border-zinc-800/90 bg-zinc-900/70 px-3 py-2 text-[11px]"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex h-4 w-4 items-center justify-center rounded ${
                    row.done
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'border border-zinc-600 text-transparent'
                  }`}
                >
                  <Check className="h-2.5 w-2.5" />
                </span>
                <span className={row.done ? 'text-zinc-200' : 'text-zinc-400'}>
                  {row.label}
                </span>
              </div>
              <span
                className={`font-mono text-[10px] ${
                  row.done ? 'text-emerald-400' : 'text-zinc-400'
                }`}
              >
                {row.state}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-zinc-800 pt-2.5 text-[10px] text-zinc-500">
        <span>Encrypted client workspace</span>
        <span className="font-mono tabular-nums text-zinc-300">-68% intake time</span>
      </div>
    </div>
  );
}
