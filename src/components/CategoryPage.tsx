import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, STUDY_EXERCISES } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { CategoryRoute, Language, Project } from '../types';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

interface CategoryPageProps {
  category: CategoryRoute;
  lang: Language;
  t: Translations['projects'];
  onSelectCategory: (category: CategoryRoute) => void;
  onBackHome: () => void;
}

export function CategoryPage({
  category,
  lang,
  t,
  onSelectCategory,
  onBackHome,
}: CategoryPageProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const currentMeta =
    category === 'all'
      ? { title: t.allTitle, description: t.allDescription }
      : (t.categories.find((c) => c.id === category) ?? t.categories[0]);

  const displayedProjects =
    category === 'all'
      ? PROJECTS
      : category === 'exercises'
        ? []
        : PROJECTS.filter((project) => project.category === category);

  const tabs: { id: CategoryRoute; label: string }[] = [
    { id: 'all', label: t.allTabLabel },
    ...t.categories.map((cat) => ({ id: cat.id as CategoryRoute, label: cat.title })),
  ];

  const renderExercisesGrid = () => (
    <div className="grid gap-5 sm:grid-cols-2">
      {STUDY_EXERCISES.map((ex, idx) => (
        <article
          key={ex.id}
          style={{ animationDelay: `${Math.min(idx * 55, 320)}ms` }}
          className="animate-card-stagger card-lift flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
        >
          <div>
            <h3 className="text-base font-semibold text-[var(--ink-primary)]">{ex.title[lang]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {ex.description[lang]}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
            <div className="flex flex-wrap gap-1.5">
              {ex.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {ex.live && (
                <a
                  href={ex.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-[var(--btn-rose-bg)] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--btn-rose-hover)]"
                >
                  {t.liveBtn}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={ex.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--ink-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                {t.codeBtn}
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <>
      <section className="animate-page-enter min-h-[75vh] bg-[var(--bg-alt)] py-10 transition-colors duration-200 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--accent-blue-border)] pb-6">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--accent-blue)] active:scale-[0.98]"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.backToHome}
            </button>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.heading}>
              {tabs.map((tab) => {
                const isActive = tab.id === category;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(tab.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? 'border-[var(--btn-blue-bg)] bg-[var(--btn-blue-bg)] text-white shadow-xs'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-blue-border)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--accent-blue)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-rose)]">
              {t.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
              {currentMeta.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {currentMeta.description}
            </p>
          </div>

          {category === 'exercises' ? (
            <div key={category} className="mt-10">{renderExercisesGrid()}</div>
          ) : (
            <>
              <div key={category} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {displayedProjects.map((project, idx) => (
                  <div
                    key={project.id}
                    style={{ animationDelay: `${Math.min(idx * 55, 360)}ms` }}
                    className="animate-card-stagger h-full"
                  >
                    <ProjectCard
                      project={project}
                      lang={lang}
                      t={t}
                      onOpenDetails={setSelectedProject}
                    />
                  </div>
                ))}
              </div>

              {category === 'all' && (
                <div className="mt-14 border-t border-[var(--accent-blue-border)] pt-10">
                  <h2 className="text-2xl font-bold text-[var(--ink-primary)]">
                    {t.exercisesDividerLabel}
                  </h2>
                  <div className="mt-6">{renderExercisesGrid()}</div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
