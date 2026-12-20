import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, STUDY_EXERCISES } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { CategoryRoute, Language, Project } from '../types';
import { Magnetic } from './Magnetic';
import { ProjectCard } from './ProjectCard';

interface CategoryPageProps {
  category: CategoryRoute;
  lang: Language;
  t: Translations['projects'];
  onSelectCategory: (category: CategoryRoute) => void;
  onOpenProject: (project: Project, list: Project[]) => void;
  onBackHome: () => void;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function CategoryPage({
  category,
  lang,
  t,
  onSelectCategory,
  onOpenProject,
  onBackHome,
}: CategoryPageProps) {
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [category]);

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
    ...t.categories.map((cat) => ({
      id: cat.id as CategoryRoute,
      label: cat.title,
    })),
  ];

  const renderExercisesGrid = () => (
    <div className="grid gap-6 lg:grid-cols-12">
      {STUDY_EXERCISES.map((ex, idx) => {
        const hasImage = Boolean(ex.image);
        return (
          <motion.article
            key={ex.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2), ease: EXPO_OUT }}
            style={{ boxShadow: 'var(--card-shadow)' }}
            className={`spotlight-card group min-w-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-blue-border)] ${
              hasImage ? 'lg:col-span-12' : 'lg:col-span-4'
            }`}
          >
            <div className={`relative z-10 ${hasImage ? 'grid lg:grid-cols-12' : 'flex h-full flex-col'}`}>
              {ex.image && (
                <div className="aspect-[16/10] overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] lg:col-span-7 lg:aspect-auto lg:min-h-[260px] lg:border-r lg:border-b-0">
                  <img
                    src={ex.image}
                    alt={ex.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div
                className={`flex flex-1 flex-col justify-between p-6 ${
                  hasImage ? 'lg:col-span-5 sm:p-8' : ''
                }`}
              >
                <div>
                  <h3 className="font-serif-display text-xl font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
                    {ex.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] text-pretty">
                    {ex.description[lang]}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {ex.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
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
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-3 py-1.5 text-xs font-semibold text-white transition-all duration-150 hover:bg-[var(--btn-rose-hover)] active:scale-[0.98]"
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
          </motion.article>
        );
      })}
    </div>
  );

  return (
    <section className="relative bg-[var(--bg-canvas)] py-12 transition-colors duration-200 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Magnetic strength={8}>
          <button
            type="button"
            onClick={onBackHome}
            className="group inline-flex cursor-pointer items-center gap-2 font-mono-tech text-xs font-medium uppercase tracking-[0.08em] text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-blue)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
            <span className="editorial-underline">{t.backToHome}</span>
          </button>
        </Magnetic>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EXPO_OUT }}
          className="mt-8 border-b border-[var(--border-strong)] pb-8"
        >
          <div className="max-w-2xl">
            <h1 className="font-serif-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02] font-normal tracking-[-0.03em] text-[var(--ink-primary)] text-balance">
              {currentMeta.title}
            </h1>
            <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-secondary)] text-pretty sm:text-base">
              {currentMeta.description}
            </p>
          </div>
        </motion.div>

        <div
          className="mt-7 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label={t.heading}
        >
          {tabs.map((tab) => {
            const isActive = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab.id)}
                className={`relative inline-flex cursor-pointer items-center rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'border-transparent text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="category-page-tab"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[var(--btn-blue-bg)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EXPO_OUT }}
            className="mt-10 space-y-12"
          >
            {displayedProjects.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
                {displayedProjects.map((project, idx) => {
                  const spanWide =
                    project.presentation === 'spotlight' ||
                    (idx === 0 && displayedProjects.length % 2 === 1);
                  return (
                    <div
                      key={project.id}
                      className={`min-w-0 ${
                        spanWide ? 'md:col-span-2 lg:col-span-12' : 'lg:col-span-6'
                      }`}
                    >
                      <ProjectCard
                        project={project}
                        lang={lang}
                        t={t}
                        variant={spanWide ? 'spotlight' : 'featured'}
                        onOpenDetails={(p) => onOpenProject(p, displayedProjects)}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {(category === 'all' || category === 'exercises') && (
              <div className={category === 'all' ? 'border-t border-[var(--border-strong)] pt-12' : ''}>
                {category === 'all' && (
                  <h2 className="mb-7 font-serif-display text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)] sm:text-3xl">
                    {t.exercisesDividerLabel}
                  </h2>
                )}
                {renderExercisesGrid()}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
