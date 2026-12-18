import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Figma,
  Github,
  X,
} from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { Language, Project } from '../types';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: Project | null;
  projectsList?: Project[];
  lang: Language;
  t: Translations['projects'];
  onSelectProject?: (project: Project) => void;
  onClose: () => void;
}

export function ProjectModal({
  project,
  projectsList = [],
  lang,
  t,
  onSelectProject,
  onClose,
}: ProjectModalProps) {
  const currentIndex = project
    ? projectsList.findIndex((item) => item.id === project.id)
    : -1;
  const canNavigate = Boolean(onSelectProject && projectsList.length > 1 && currentIndex >= 0);

  const prevProject = canNavigate
    ? projectsList[(currentIndex - 1 + projectsList.length) % projectsList.length]
    : null;
  const nextProject = canNavigate
    ? projectsList[(currentIndex + 1) % projectsList.length]
    : null;

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && prevProject && onSelectProject) {
        onSelectProject(prevProject);
      } else if (event.key === 'ArrowRight' && nextProject && onSelectProject) {
        onSelectProject(nextProject);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, prevProject, nextProject, onSelectProject, onClose]);

  if (!project) return null;

  const stackItems = Array.isArray(project.stack) ? project.stack : project.stack[lang];

  return createPortal(
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#08101E]/72 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        key={project.id}
        className="animate-modal-in flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal sticky header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-6 py-5 sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[var(--accent-blue)]">
                {project.formatLabel[lang]}
              </span>
              {project.badge && (
                <span className="rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-rose-ink)]">
                  {project.badge[lang]}
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-serif-display text-2xl leading-tight font-medium text-[var(--ink-primary)] sm:text-3xl"
            >
              {project.title[lang]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-rose-border)] hover:bg-[var(--accent-rose-tint)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable case study body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6 text-sm leading-relaxed text-[var(--ink-secondary)] sm:px-8">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
            <ProjectPreview project={project} lang={lang} t={t} size="modal" />
          </div>

          {project.note && (
            <div className="rounded-xl border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-4 py-3 text-xs font-medium text-[var(--accent-blue-ink)]">
              {project.note[lang]}
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-blue)]">
                {t.modal.context}
              </h4>
              <p className="mt-2 text-[var(--ink-primary)]">{project.context[lang]}</p>
            </div>

            <div>
              <h4 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-blue)]">
                {t.modal.whatWasBuilt}
              </h4>
              <p className="mt-2 text-[var(--ink-secondary)]">{project.whatWasBuilt[lang]}</p>
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-5">
            <h4 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-rose)]">
              {t.modal.highlights}
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights[lang].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[var(--ink-primary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-5">
            <h4 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-blue)]">
              {t.modal.stack}
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {stackItems.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2.5 py-1 text-xs text-[var(--ink-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-5">
            <h4 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t.modal.links}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--btn-rose-bg)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--btn-rose-hover)]"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)]"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-4 py-2 text-xs font-semibold text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)]"
                >
                  <Figma className="h-3.5 w-3.5" />
                  {t.figmaBtn}
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Previous / Next project navigation footer */}
        {canNavigate && prevProject && nextProject && onSelectProject && (
          <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-6 py-3.5 sm:px-8">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group inline-flex max-w-[46%] cursor-pointer items-center gap-2 text-left text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-blue)]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
              <span className="truncate">{prevProject.title[lang]}</span>
            </button>

            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(projectsList.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group inline-flex max-w-[46%] cursor-pointer items-center gap-2 text-right text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-blue)]"
            >
              <span className="truncate">{nextProject.title[lang]}</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
