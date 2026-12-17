import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, CheckCircle2, Figma, Github, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { Language, Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  lang: Language;
  t: Translations['projects'];
  onClose: () => void;
}

export function ProjectModal({ project, lang, t, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#09111F]/65 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--accent-blue-border)] pb-4">
          <div>
            {project.badge && (
              <span className="mb-2 inline-block rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-rose-ink)]">
                {project.badge[lang]}
              </span>
            )}
            <h3 id="project-modal-title" className="text-2xl font-bold text-[var(--ink-primary)]">
              {project.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-rose-border)] hover:bg-[var(--accent-rose-tint)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {project.image && (
            <div
              className={`overflow-hidden rounded-xl border border-[var(--border-subtle)] ${
                project.imageFit === 'contain' ? 'bg-[var(--bg-surface-soft)] p-4' : 'bg-[var(--bg-surface-soft)]'
              }`}
            >
              <img
                src={project.image}
                alt={project.title[lang]}
                className={`max-h-72 w-full ${
                  project.imageFit === 'contain' ? 'object-contain' : 'object-cover object-top'
                }`}
              />
            </div>
          )}

          {project.note && (
            <div className="rounded-xl border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] p-3.5 text-xs font-medium text-[var(--accent-blue-ink)]">
              {project.note[lang]}
            </div>
          )}

          <div>
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">
              {t.modal.context}
            </h4>
            <p className="mt-1.5 text-[var(--ink-primary)]">{project.context[lang]}</p>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">
              {t.modal.whatWasBuilt}
            </h4>
            <p className="mt-1.5 text-[var(--ink-secondary)]">{project.whatWasBuilt[lang]}</p>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-rose)]">
              {t.modal.highlights}
            </h4>
            <ul className="mt-2 space-y-2">
              {project.highlights[lang].map((point) => (
                <li key={point} className="flex items-start gap-2 text-[var(--ink-primary)]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">
              {t.modal.stack}
            </h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2.5 py-1 text-xs text-[var(--ink-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-4">
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {t.modal.links}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--btn-rose-bg)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--btn-rose-hover)]"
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)]"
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
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-4 py-2 text-xs font-semibold text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)]"
                >
                  <Figma className="h-3.5 w-3.5" />
                  {t.figmaBtn}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
