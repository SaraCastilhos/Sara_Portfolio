import { useRef, type MouseEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Figma, Github, Layers } from 'lucide-react';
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
  editorialIndex,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const stackItems = Array.isArray(project.stack) ? project.stack : project.stack[lang];

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    const maxTilt = variant === 'spotlight' ? 2.2 : 3.5;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.setProperty('--rx', `${(-py * maxTilt).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(px * maxTilt).toFixed(2)}deg`);
    el.style.setProperty('--ty', '-3px');
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--ty', '0px');
  };

  const renderLinks = () => (
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] pt-4">
      <div className="flex flex-wrap items-center gap-2">
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-[var(--btn-rose-hover)]"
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
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--ink-primary)]"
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
        className="group/btn inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-[var(--accent-blue)] transition-colors hover:bg-[var(--accent-blue-tint)] hover:text-[var(--accent-blue-ink)]"
      >
        <Layers className="h-3.5 w-3.5" />
        {t.detailsBtn}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      </button>
    </div>
  );

  // Full-width editorial split spotlight layout (e.g., INOVA Capstone)
  if (variant === 'spotlight') {
    return (
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ boxShadow: 'var(--card-shadow)' }}
        className="interactive-tilt group min-w-0 w-full overflow-hidden rounded-[1.75rem] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent-blue-border)]"
      >
        <div className="relative z-10 grid min-w-0 lg:grid-cols-12">
          <div className="min-w-0 border-b border-[var(--border-subtle)] lg:col-span-7 lg:border-r lg:border-b-0">
            <ProjectPreview project={project} lang={lang} t={t} size="spotlight" />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {editorialIndex && (
                    <span className="font-serif-display text-lg italic text-[var(--accent-rose)]">
                      {editorialIndex}
                    </span>
                  )}
                  <span className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[var(--accent-blue)]">
                    {project.formatLabel[lang]}
                  </span>
                </div>
                {project.badge && (
                  <span className="rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-rose-ink)]">
                    {project.badge[lang]}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-serif-display text-2xl leading-snug font-medium tracking-tight text-[var(--ink-primary)] sm:text-[1.7rem]">
                {project.title[lang]}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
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
                    className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2.5 py-0.5 text-[11px] text-[var(--ink-secondary)]"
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
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ boxShadow: 'var(--card-shadow)' }}
      className={`interactive-tilt group flex h-full min-w-0 w-full flex-col overflow-hidden rounded-[1.5rem] border bg-[var(--bg-surface)] ${
        project.featured
          ? 'border-[var(--border-strong)] hover:border-[var(--accent-rose-border)]'
          : 'border-[var(--border-subtle)] hover:border-[var(--accent-blue-border)]'
      }`}
    >
      <div className="relative z-10 min-w-0 border-b border-[var(--border-subtle)]">
        <ProjectPreview
          project={project}
          lang={lang}
          t={t}
          size={variant === 'featured' ? 'featured' : 'standard'}
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {editorialIndex && (
              <span className="font-serif-display text-sm italic text-[var(--accent-rose)]">
                {editorialIndex}
              </span>
            )}
            <span className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[var(--accent-blue)]">
              {project.formatLabel[lang]}
            </span>
          </div>
          {project.badge && (
            <span className="rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent-rose-ink)]">
              {project.badge[lang]}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-serif-display text-xl leading-snug font-medium tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)]">
          {project.title[lang]}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {project.summary[lang]}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {stackItems.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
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
