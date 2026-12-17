import { ArrowRight, Code2, LayoutGrid, Palette, Server } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { CategoryRoute } from '../types';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  t: Translations['projects'];
  onOpenCategory: (category: CategoryRoute) => void;
}

const CATEGORY_ICONS: Record<Exclude<CategoryRoute, 'all'>, typeof LayoutGrid> = {
  web: LayoutGrid,
  backend: Server,
  design: Palette,
  exercises: Code2,
};

export function ProjectsSection({ t, onOpenCategory }: ProjectsSectionProps) {
  return (
    <section
      id="projetos"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-alt)] py-16 transition-colors duration-200 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-rose)]">
                {t.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                {t.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {t.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenCategory('all')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-xl border border-[var(--accent-blue)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-blue)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--btn-blue-bg)] hover:text-white active:scale-[0.98] sm:self-auto"
            >
              {t.viewAllBtn}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div
            style={{ boxShadow: 'var(--card-shadow)' }}
            className="mt-10 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)]"
          >
            <div className="grid divide-y divide-[var(--border-subtle)] md:grid-cols-2 md:divide-x md:divide-y">
              {t.categories.map((cat, idx) => {
                const Icon = CATEGORY_ICONS[cat.id];
                const isRose = idx % 2 === 1;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onOpenCategory(cat.id)}
                    className="group flex cursor-pointer flex-col justify-between p-6 text-left transition-colors duration-200 hover:bg-[var(--bg-surface-soft)] sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:-translate-y-0.5 ${
                            isRose
                              ? 'border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] text-[var(--accent-rose)]'
                              : 'border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] text-[var(--accent-blue)]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-blue)] transition-colors group-hover:text-[var(--accent-rose)]">
                          {t.openCategory}
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-bold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)]">
                        {cat.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {cat.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {cat.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2.5 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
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
