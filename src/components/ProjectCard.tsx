import { ArrowUpRight, Figma, Github, Info } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { Language, Project } from '../types';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCardProps {
  project: Project;
  lang: Language;
  t: Translations['projects'];
  onOpenDetails: (project: Project) => void;
}

export function ProjectCard({ project, lang, t, onOpenDetails }: ProjectCardProps) {
  return (
    <article
      className={`card-lift group flex h-full flex-col overflow-hidden rounded-2xl border bg-[var(--bg-surface)] ${
        project.featured ? 'border-[var(--accent-rose-border)]' : 'border-[var(--border-subtle)]'
      }`}
    >
      <ProjectPreview variant={project.preview} />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold leading-snug text-[var(--ink-primary)]">
            {project.title[lang]}
          </h3>
          {project.badge && (
            <span className="shrink-0 rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-rose-ink)]">
              {project.badge[lang]}
            </span>
          )}
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {project.summary[lang]}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
          <div className="flex flex-wrap items-center gap-2">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--btn-rose-bg)] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--btn-rose-hover)]"
              >
                {t.liveBtn}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--ink-primary)]"
              >
                <Github className="h-3.5 w-3.5" />
                {t.codeBtn}
              </a>
            )}
            {project.links.figma && (
              <a
                href={project.links.figma}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-2.5 py-1.5 text-xs font-medium text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)]"
              >
                <Figma className="h-3.5 w-3.5" />
                {t.figmaBtn}
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-[var(--accent-blue)] transition-colors hover:bg-[var(--accent-blue-tint)]"
          >
            <Info className="h-3.5 w-3.5" />
            {t.detailsBtn}
          </button>
        </div>
      </div>
    </article>
  );
}
