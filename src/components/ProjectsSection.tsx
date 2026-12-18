import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Code2, Github, LayoutGrid, Palette, Server } from 'lucide-react';
import { PROJECTS, STUDY_EXERCISES } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { CategoryRoute, Language, Project } from '../types';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  lang: Language;
  t: Translations['projects'];
  onOpenCategory: (category: CategoryRoute) => void;
  onOpenProject: (project: Project, list: Project[]) => void;
}

type HomeFilter = 'featured' | Exclude<CategoryRoute, 'all'>;

const CATEGORY_ICONS: Record<Exclude<CategoryRoute, 'all'>, typeof LayoutGrid> = {
  web: LayoutGrid,
  backend: Server,
  design: Palette,
  exercises: Code2,
};

export function ProjectsSection({
  lang,
  t,
  onOpenCategory,
  onOpenProject,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<HomeFilter>('featured');

  const spotlightProject = PROJECTS.find((p) => p.id === 'inova') ?? PROJECTS[0];
  const secondaryFeaturedIds = ['fhdod', 'roammates', 'rpg-masmorra', 'morary'];
  const secondaryFeatured = secondaryFeaturedIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p));

  const featuredCollection = [spotlightProject, ...secondaryFeatured];

  const categoryFiltered =
    filter === 'featured' || filter === 'exercises'
      ? []
      : PROJECTS.filter((p) => p.category === filter);

  const filterTabs: { id: HomeFilter; label: string }[] = [
    { id: 'featured', label: t.featuredTab },
    ...t.categories.map((cat) => ({
      id: cat.id as HomeFilter,
      label: cat.title,
    })),
  ];

  return (
    <section
      id="projetos"
      className="bg-[var(--bg-alt)] py-16 transition-colors duration-200 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-rose)]">
                {t.eyebrow}
              </p>
              <h2 className="mt-2.5 font-serif-display text-3xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.65rem]">
                {t.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {t.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenCategory('all')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full border border-[var(--accent-blue)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-blue)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--btn-blue-bg)] hover:text-white active:scale-[0.98] lg:self-auto"
            >
              {t.viewAllBtn}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </Reveal>

        {/* Interactive editorial filter bar */}
        <Reveal delayMs={60}>
          <div
            className="mt-9 flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-5"
            role="tablist"
            aria-label={t.heading}
          >
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex cursor-pointer items-center rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    isActive
                      ? 'border-[var(--btn-blue-bg)] bg-[var(--btn-blue-bg)] text-white shadow-xs'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-blue-border)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Curated Featured Asymmetric Showcase */}
        {filter === 'featured' && (
          <div key="featured" className="mt-9 space-y-6">
            {/* 01 — Full-width Spotlight: INOVA */}
            <div className="animate-card-stagger">
              <ProjectCard
                project={spotlightProject}
                lang={lang}
                t={t}
                variant="spotlight"
                editorialIndex="01"
                onOpenDetails={(p) => onOpenProject(p, featuredCollection)}
              />
            </div>

            {/* 02 & 03 — Asymmetric 7 + 5: Hospital FHDOD (dual-view) + RoamMates (mobile) */}
            <div className="grid gap-6 lg:grid-cols-12">
              {secondaryFeatured[0] && (
                <div style={{ animationDelay: '70ms' }} className="animate-card-stagger min-w-0 lg:col-span-7">
                  <ProjectCard
                    project={secondaryFeatured[0]}
                    lang={lang}
                    t={t}
                    variant="featured"
                    editorialIndex="02"
                    onOpenDetails={(p) => onOpenProject(p, featuredCollection)}
                  />
                </div>
              )}
              {secondaryFeatured[1] && (
                <div style={{ animationDelay: '130ms' }} className="animate-card-stagger min-w-0 lg:col-span-5">
                  <ProjectCard
                    project={secondaryFeatured[1]}
                    lang={lang}
                    t={t}
                    variant="featured"
                    editorialIndex="03"
                    onOpenDetails={(p) => onOpenProject(p, featuredCollection)}
                  />
                </div>
              )}
            </div>

            {/* 04 & 05 — Asymmetric 5 + 7: RPG em C (interactive terminal) + Morary */}
            <div className="grid gap-6 lg:grid-cols-12">
              {secondaryFeatured[2] && (
                <div style={{ animationDelay: '160ms' }} className="animate-card-stagger min-w-0 lg:col-span-5">
                  <ProjectCard
                    project={secondaryFeatured[2]}
                    lang={lang}
                    t={t}
                    variant="featured"
                    editorialIndex="04"
                    onOpenDetails={(p) => onOpenProject(p, featuredCollection)}
                  />
                </div>
              )}
              {secondaryFeatured[3] && (
                <div style={{ animationDelay: '210ms' }} className="animate-card-stagger min-w-0 lg:col-span-7">
                  <ProjectCard
                    project={secondaryFeatured[3]}
                    lang={lang}
                    t={t}
                    variant="featured"
                    editorialIndex="05"
                    onOpenDetails={(p) => onOpenProject(p, featuredCollection)}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Filtered Category Showcase right on Home */}
        {filter !== 'featured' && filter !== 'exercises' && (
          <div key={filter} className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {categoryFiltered.map((project, idx) => {
              const spanWide =
                (idx === 0 && categoryFiltered.length % 2 === 1) ||
                project.presentation === 'spotlight';
              return (
                <div
                  key={project.id}
                  style={{ animationDelay: `${Math.min(idx * 65, 320)}ms` }}
                  className={`animate-card-stagger min-w-0 ${
                    spanWide ? 'md:col-span-2 lg:col-span-12' : 'lg:col-span-6'
                  }`}
                >
                  <ProjectCard
                    project={project}
                    lang={lang}
                    t={t}
                    variant={spanWide ? 'spotlight' : 'featured'}
                    editorialIndex={String(idx + 1).padStart(2, '0')}
                    onOpenDetails={(p) => onOpenProject(p, categoryFiltered)}
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* Exercises Filtered Showcase on Home (featuring real image of Mundo da Natureza) */}
        {filter === 'exercises' && (
          <div key="exercises" className="mt-9 grid gap-6 lg:grid-cols-12">
            {STUDY_EXERCISES.map((ex, idx) => {
              const hasImage = Boolean(ex.image);
              return (
                <article
                  key={ex.id}
                  style={{
                    animationDelay: `${idx * 65}ms`,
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
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--ink-primary)]"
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
        )}

        {/* Quiet Editorial Index to Dedicated Category Pages */}
        <Reveal delayMs={100}>
          <div className="mt-14 border-t border-[var(--border-strong)] pt-8">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {t.categories.map((cat, idx) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const isRose = idx % 2 === 1;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onOpenCategory(cat.id)}
                    className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-blue-border)] hover:bg-[var(--bg-surface)]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                          isRose
                            ? 'border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] text-[var(--accent-rose)]'
                            : 'border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] text-[var(--accent-blue)]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)]">
                          {cat.title}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-rose)]" />
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
