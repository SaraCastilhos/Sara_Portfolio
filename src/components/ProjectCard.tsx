import { useRef, type PointerEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Figma, Github } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { Language, Project } from '../types';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCardProps {
  project: Project;
  lang: Language;
  t: Translations['projects'];
  onOpenDetails: (project: Project) => void;
  variant?: 'spotlight' | 'featured' | 'standard';
  editorialIndex?: string;
}

export function ProjectCard({
  project,
  lang,
  t,
  onOpenDetails,
  variant = 'standard',
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const stackItems = Array.isArray(project.stack) ? project.stack : project.stack[lang];

  // Zero re-render cursor spotlight via CSS variables (mouse-only)
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const renderLinks = () => (
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] pt-4">
      <div className="flex flex-wrap items-center gap-2">
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-3 py-1.5 text-xs font-semibold text-white transition-all duration-150 hover:bg-[var(--btn-rose-hover)] active:scale-[0.98]"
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
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue-border)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--ink-primary)]"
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
            className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-3 py-1.5 text-xs font-medium text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)]"
          >
            <Figma className="h-3.5 w-3.5" />
            {t.figmaBtn}
          </a>
        )}
      </div>

      <button
        type="button"
        onClick={() => onOpenDetails(project)}
        className="group/btn inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--btn-blue-bg)] hover:text-white active:scale-[0.98]"
      >
        <span>{t.detailsBtn}</span>
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      </button>
    </div>
  );

  // Full-width editorial split spotlight layout (e.g., INOVA Capstone)
  if (variant === 'spotlight') {
    return (
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        style={{ boxShadow: 'var(--card-shadow)' }}
        className="spotlight-card group min-w-0 w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-blue-border)]"
      >
        <div className="relative z-10 grid min-w-0 lg:grid-cols-12">
          <div
            onClick={() => onOpenDetails(project)}
            className="min-w-0 cursor-pointer border-b border-[var(--border-subtle)] lg:col-span-7 lg:border-r lg:border-b-0"
          >
            <ProjectPreview
              project={project}
              lang={lang}
              t={t}
              size="spotlight"
              instanceId="spotlight"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--accent-blue)]">
                  {project.formatLabel[lang]}
                </span>
                {project.badge && (
                  <span className="rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent-rose-ink)]">
                    {project.badge[lang]}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-serif-display text-2xl leading-[1.15] font-medium tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[1.75rem]">
                <button
                  type="button"
                  onClick={() => onOpenDetails(project)}
                  className="cursor-pointer text-left transition-colors hover:text-[var(--accent-blue)]"
                >
                  {project.title[lang]}
                </button>
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] text-pretty">
                {project.summary[lang]}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                {project.highlights[lang].slice(0, 2).map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-rose)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {stackItems.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">{renderLinks()}</div>
          </div>
        </div>
      </article>
    );
  }

  // Featured & Standard vertical editorial cards
  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      style={{ boxShadow: 'var(--card-shadow)' }}
      className={`spotlight-card group flex h-full min-w-0 w-full flex-col overflow-hidden rounded-xl border bg-[var(--bg-surface)] ${
        project.featured
          ? 'border-[var(--border-strong)] hover:border-[var(--accent-rose-border)]'
          : 'border-[var(--border-subtle)] hover:border-[var(--accent-blue-border)]'
      }`}
    >
      <div
        onClick={() => onOpenDetails(project)}
        className="relative z-10 min-w-0 cursor-pointer border-b border-[var(--border-subtle)]"
      >
        <ProjectPreview
          project={project}
          lang={lang}
          t={t}
          size={variant === 'featured' ? 'featured' : 'standard'}
          instanceId={variant}
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--accent-blue)]">
            {project.formatLabel[lang]}
          </span>
          {project.badge && (
            <span className="rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent-rose-ink)]">
              {project.badge[lang]}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-serif-display text-xl leading-[1.2] font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="cursor-pointer text-left transition-colors group-hover:text-[var(--accent-blue)]"
          >
            {project.title[lang]}
          </button>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)] text-pretty">
          {project.summary[lang]}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {stackItems.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5">{renderLinks()}</div>
      </div>
    </article>
  );
}
