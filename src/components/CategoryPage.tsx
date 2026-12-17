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
      {STUDY_EXERCISES.map((ex) => (
        <article
          key={ex.id}
          className="card-lift flex flex-col justify-between rounded-2xl border border-[#EAE6EC] bg-white p-5"
        >
          <div>
            <h3 className="text-base font-semibold text-[#1D1E26]">{ex.title[lang]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#525568]">
              {ex.description[lang]}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE6EC] pt-3.5">
            <div className="flex flex-wrap gap-1.5">
              {ex.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech rounded-md border border-[#EAE6EC] bg-[#FCFAFB] px-2 py-0.5 text-[11px] text-[#525568]"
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
                  className="inline-flex items-center gap-1 rounded-lg bg-[#FBF0F4] px-2.5 py-1.5 text-xs font-semibold text-[#9F4769] transition-colors hover:bg-[#F5DCE6]"
                >
                  {t.liveBtn}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={ex.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[#EAE6EC] bg-white px-2.5 py-1.5 text-xs font-medium text-[#525568] transition-colors hover:border-[#C6DCF0] hover:bg-[#EFF5FB] hover:text-[#1D1E26]"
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
    <section className="min-h-[75vh] bg-[#DFECF7] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#B8D1EA] pb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C8D9EA] bg-white px-4 py-2 text-sm font-semibold text-[#132238] transition-colors hover:border-[#1E4E8C] hover:bg-[#E6F0FA] hover:text-[#1E4E8C]"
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
                      ? 'border-[#1E4E8C] bg-[#1E4E8C] text-white'
                      : 'border-[#C8D9EA] bg-white text-[#3E526A] hover:border-[#3B82C4] hover:bg-[#E6F0FA] hover:text-[#1E4E8C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 max-w-2xl">
          <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[#B2577A]">
            {t.eyebrow}
          </p>
          <h1 className="mt-2 font-serif-display text-3xl font-medium tracking-tight text-[#1D1E26] sm:text-4xl">
            {currentMeta.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#525568] sm:text-base">
            {currentMeta.description}
          </p>
        </div>

        {category === 'exercises' ? (
          <div className="mt-10">{renderExercisesGrid()}</div>
        ) : (
          <>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  lang={lang}
                  t={t}
                  onOpenDetails={setSelectedProject}
                />
              ))}
            </div>

            {category === 'all' && (
              <div className="mt-14 border-t border-[#C6DCF0] pt-10">
                <h2 className="font-serif-display text-2xl font-medium text-[#1D1E26]">
                  {t.exercisesDividerLabel}
                </h2>
                <div className="mt-6">{renderExercisesGrid()}</div>
              </div>
            )}
          </>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
