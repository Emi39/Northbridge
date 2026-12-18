import {ArrowLeft, ArrowRight, ArrowUpRight, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import type {Project} from '../types/portfolio';
import {ProjectMockupPreview} from './ProjectMockupPreview';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onRequestSimilar: (project: Project) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
  onRequestSimilar,
}: CaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  useEffect(() => {
    if (!project) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose, onNavigate]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        className="animate-backdrop-fade fixed inset-0 bg-zinc-950/75 backdrop-blur-xs"
      />

      <div className="animate-modal-reveal relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-2xl dark:border-zinc-800 dark:bg-[#111113] dark:text-zinc-100">
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
          <div className="min-w-0">
            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
              <span>{project.category}</span>
              <span className="mx-1.5 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span>{project.clientType}</span>
              <span className="mx-1.5 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                ·
              </span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </p>
            <h2
              id="case-study-modal-title"
              className="font-display truncate text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-2xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div
          ref={scrollContainerRef}
          className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-6"
        >
          <div className="mx-auto max-h-[300px] w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 sm:max-h-[320px]">
            {project.image && !imageError ? (
              <img
                src={project.image}
                alt={project.imageAlt ?? project.title}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full max-h-[300px] w-full object-cover object-center sm:max-h-[320px]"
              />
            ) : project.previewVariant ? (
              <div className="h-[280px] sm:h-[310px]">
                <ProjectMockupPreview variant={project.previewVariant} />
              </div>
            ) : (
              <div className="flex h-[260px] w-full items-center justify-center bg-zinc-900 text-zinc-100">
                <span className="font-display text-2xl font-semibold">{project.title}</span>
              </div>
            )}
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 border-b border-zinc-200 pb-7 dark:border-zinc-800 sm:grid-cols-3">
            {project.results.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono tabular-nums text-2xl font-medium text-emerald-700 dark:text-emerald-400 sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-zinc-600 dark:text-zinc-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                The Challenge
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.challenge}
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                The Solution
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-7 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-200">
              Tech Stack
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {project.techStack.join(' · ')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 bg-zinc-50/80 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-950/60 sm:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous case study"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next case study"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRequestSimilar(project)}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
          >
            Request a Similar Site
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
