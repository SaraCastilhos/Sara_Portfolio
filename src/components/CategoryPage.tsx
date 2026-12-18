import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, STUDY_EXERCISES } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { CategoryRoute, Language, Project } from '../types';
import { ProjectCard } from './ProjectCard';

interface CategoryPageProps {
  category: CategoryRoute;
  lang: Language;
  t: Translations['projects'];
  onSelectCategory: (category: CategoryRoute) => void;
  onOpenProject: (project: Project, list: Project[]) => void;
  onBackHome: () => void;
}

export function CategoryPage({
  category,
  lang,
  t,
  onSelectCategory,
  onOpenProject,
  onBackHome,
}: CategoryPageProps) {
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
    <div className="grid gap-6 lg:grid-cols-12">
      {STUDY_EXERCISES.map((ex, idx) => {
        const hasImage = Boolean(ex.image);
        return (
          <article
            key={ex.id}
            style={{
              animationDelay: `${Math.min(idx * 60, 300)}ms`,
              boxShadow: 'var(--card-shadow)',
            }}
            className={`animate-card-stagger card-lift group min-w-0 overflow-hidden rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${
              hasImage ? 'lg:col-span-12' : 'lg:col-span-4'
            }`}
          >
            <div className={hasImage ? 'grid lg:grid-cols-12' : 'flex h-full flex-col'}>
              {ex.image && (
                <div className="h-56 overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] sm:h-64 lg:col-span-7 lg:h-auto lg:border-r lg:border-b-0">
                  <img
                    src={ex.image}
                    alt={ex.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}

              <div
                className={`flex flex-1 flex-col justify-between p-6 ${
                  hasImage ? 'lg:col-span-5 sm:p-7' : ''
                }`}
              >
                <div>
                  <span className="font-serif-display text-sm italic text-[var(--accent-rose)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-1.5 font-serif-display text-xl font-medium text-[var(--ink-primary)]">
                    {ex.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {ex.description[lang]}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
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
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--btn-rose-hover)]"
                      >
                        {t.liveBtn}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={ex.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--ink-primary)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      {t.codeBtn}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <section className="animate-page-enter min-h-[75vh] bg-[var(--bg-alt)] py-10 transition-colors duration-200 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-strong)] pb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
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
                  className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? 'border-[var(--btn-blue-bg)] bg-[var(--btn-blue-bg)] text-white shadow-xs'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-blue-border)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 max-w-2xl">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-rose)]">
            {t.eyebrow}
          </p>
          <h1 className="mt-2 font-serif-display text-3xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.75rem]">
            {currentMeta.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {currentMeta.description}
          </p>
        </div>

        {category === 'exercises' ? (
          <div key={category} className="mt-10">
            {renderExercisesGrid()}
          </div>
        ) : (
          <>
            <div key={category} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
              {displayedProjects.map((project, idx) => {
                const isSpotlight = idx === 0 && (category === 'all' || project.featured);
                return (
                  <div
                    key={project.id}
                    style={{ animationDelay: `${Math.min(idx * 55, 360)}ms` }}
                    className={`animate-card-stagger min-w-0 ${
                      isSpotlight ? 'md:col-span-2 lg:col-span-12' : 'lg:col-span-6'
                    }`}
                  >
                    <ProjectCard
                      project={project}
                      lang={lang}
                      t={t}
                      variant={isSpotlight ? 'spotlight' : 'featured'}
                      editorialIndex={String(idx + 1).padStart(2, '0')}
                      onOpenDetails={(p) => onOpenProject(p, displayedProjects)}
                    />
                  </div>
                );
              })}
            </div>

            {category === 'all' && (
              <div className="mt-16 border-t border-[var(--border-strong)] pt-12">
                <h2 className="font-serif-display text-2xl font-medium text-[var(--ink-primary)] sm:text-3xl">
                  {t.exercisesDividerLabel}
                </h2>
                <div className="mt-7">{renderExercisesGrid()}</div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
