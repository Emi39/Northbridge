import {ArrowUpRight} from 'lucide-react';
import {useMemo, useState} from 'react';
import {PROJECT_CATEGORIES, PROJECTS} from '../data/siteConfig';
import type {Project, ProjectCategory} from '../types/portfolio';
import {countProjectsByCategory, filterProjects} from '../utils/portfolioLogic';
import {ProjectMockupPreview} from './ProjectMockupPreview';

interface PortfolioSectionProps {
  onSelectProject: (project: Project) => void;
}

export function PortfolioSection({onSelectProject}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const counts = useMemo(() => countProjectsByCategory(PROJECTS), []);
  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, activeCategory),
    [activeCategory]
  );

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({...prev, [id]: true}));
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-zinc-200/80 py-20 dark:border-zinc-800/80 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2
              id="work-heading"
              className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              Selected Work
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Recent client launches across service businesses, online stores, and
              custom web software. Select any project to inspect the challenge,
              approach, and measurable outcome.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
                    isSelected
                      ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono tabular-nums text-[11px] ${
                      isSelected
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="projects-grid"
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2"
        >
          {filteredProjects.map((project) => {
            const showFallback = !project.image || failedImages[project.id];
            return (
              <article key={project.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View case study for ${project.title}`}
                  className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 transition-transform duration-200 group-hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                    {!showFallback && project.image ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(project.id)}
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : project.previewVariant ? (
                      <ProjectMockupPreview variant={project.previewVariant} compact />
                    ) : (
                      <div className="flex h-full w-full items-end bg-gradient-to-br from-zinc-800 to-zinc-950 p-6 text-zinc-100">
                        <span className="font-display text-xl font-semibold">
                          {project.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          <span>{project.clientType}</span>
                          <span className="mx-1.5 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </p>
                        <h3 className="font-display mt-1 text-xl font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-emerald-700 dark:text-zinc-50 dark:group-hover:text-emerald-400 sm:text-2xl">
                          {project.title}
                        </h3>
                      </div>

                      <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors group-hover:border-emerald-500/40 group-hover:text-emerald-700 dark:border-zinc-800 dark:text-zinc-400 dark:group-hover:border-emerald-500/40 dark:group-hover:text-emerald-400">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="mt-2 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {project.resultHeadline}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.summary}
                    </p>

                    <div className="mt-auto pt-4">
                      <p className="border-t border-zinc-200/70 pt-3.5 text-xs text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-500">
                        {project.techStack.join(' · ')}
                      </p>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
