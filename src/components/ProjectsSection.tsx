import { ArrowUpRight, Github, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectVisual } from './ProjectVisual';

const CATEGORIES: ('All' | ProjectCategory)[] = ['All', 'AI / ML', 'Full-Stack', 'Mobile & Systems'];

export function ProjectsSection() {
  const { data } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? data.projects
      : data.projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="border-b border-slate-800/70 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs text-cyan-400">01. Selected Engineering Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Production Systems & ML Architectures
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0B0F17] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isActive
                      ? 'bg-cyan-400 text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const isWide = activeCategory === 'All' && idx === 0;
            return (
              <article
                key={project.id}
                className={`group hud-bracket flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0D121D] transition-colors duration-150 hover:border-cyan-400/40 ${
                  isWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div className={`relative overflow-hidden border-b border-slate-800/80 ${isWide ? 'h-64 sm:h-72' : 'h-52'}`}>
                  <ProjectVisual project={project} />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D121D]/70 via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <span className="text-cyan-400">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.period}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-50">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-400">{project.subtitle}</p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="grid grid-cols-3 gap-2 border-y border-slate-800/80 py-3">
                      {project.metrics.slice(0, 3).map((metric) => (
                        <div key={metric.label}>
                          <div className="text-[11px] text-slate-400">{metric.label}</div>
                          <div className="font-mono text-xs font-semibold text-slate-100 tabular-nums">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="mt-3 font-mono text-xs text-slate-400 truncate">
                      {project.techStack.join(' · ')}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400"
                      >
                        <span>Inspect Architecture</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Repository</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0D121D] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-700 bg-[#121928] text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <span className="text-cyan-400">{selectedProject.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedProject.period}</span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-2 pr-12 font-display text-2xl font-bold text-slate-50"
            >
              {selectedProject.title}
            </h3>
            <p className="mt-1 text-sm text-slate-400">{selectedProject.subtitle}</p>

            <div className="mt-6 h-60 overflow-hidden rounded-xl border border-slate-800">
              <ProjectVisual project={selectedProject} />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-slate-300">
              {selectedProject.summary}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl border border-slate-800 bg-[#090D16] p-4">
              {selectedProject.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="text-xs text-slate-400">{metric.label}</div>
                  <div className="mt-1 font-mono text-base font-semibold text-cyan-300 tabular-nums">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h4 className="font-display text-sm font-semibold text-slate-200">
                Engineering Highlights
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-cyan-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-xs text-slate-400">
                {selectedProject.techStack.join(' · ')}
              </p>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-300 whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Open on GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
