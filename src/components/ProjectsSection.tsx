import { ArrowRight, Code2, LayoutGrid, Palette, Server } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { CategoryRoute } from '../types';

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
    <section id="projetos" className="border-t border-[#C0D5EA] bg-[#DFECF7] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#1E4E8C]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 font-serif-display text-3xl font-medium tracking-tight text-[#132238] sm:text-4xl">
              {t.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3E526A] sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenCategory('all')}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-xl border border-[#1E4E8C] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E4E8C] shadow-xs transition-colors hover:bg-[#1E4E8C] hover:text-white sm:self-auto"
          >
            {t.viewAllBtn}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-[#C0D5EA] bg-white shadow-[0_18px_38px_-24px_rgba(19,34,56,0.22)]">
          <div className="grid divide-y divide-[#E0EBF5] md:grid-cols-2 md:divide-x md:divide-y">
            {t.categories.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.id];
              const isDarkBlue = idx % 2 === 0;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onOpenCategory(cat.id)}
                  className="group flex cursor-pointer flex-col justify-between p-6 text-left transition-colors hover:bg-[#F5F9FD] sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isDarkBlue
                            ? 'border-[#1E4E8C]/20 bg-[#1E4E8C] text-white'
                            : 'border-[#B8D1EA] bg-[#E6F0FA] text-[#1E4E8C]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B82C4] transition-colors group-hover:text-[#1E4E8C]">
                        {t.openCategory}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif-display text-2xl font-medium text-[#132238] transition-colors group-hover:text-[#1E4E8C]">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3E526A]">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {cat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech rounded-md border border-[#D4E2F0] bg-[#F5F9FD] px-2.5 py-0.5 text-[11px] text-[#3E526A]"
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
      </div>
    </section>
  );
}
