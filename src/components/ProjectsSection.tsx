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
    <section id="projetos" className="border-t border-[#DDE3EC] bg-[#EEF2F6] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#B86472]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#182230] sm:text-3xl">
              {t.heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenCategory('all')}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-xl border border-[#365675] bg-[#FCFDFE] px-4 py-2.5 text-sm font-semibold text-[#365675] transition-colors hover:bg-[#365675] hover:text-white sm:self-auto"
          >
            {t.viewAllBtn}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-[#D4DCE7] bg-[#FCFDFE] shadow-[0_14px_34px_-24px_rgba(24,34,48,0.16)]">
          <div className="grid divide-y divide-[#E4E9F0] md:grid-cols-2 md:divide-x md:divide-y">
            {t.categories.map((cat, idx) => {
              const Icon = CATEGORY_ICONS[cat.id];
              const isTerracotta = idx % 2 === 1;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onOpenCategory(cat.id)}
                  className="group flex cursor-pointer flex-col justify-between p-6 text-left transition-colors hover:bg-[#F7F9FB] sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                          isTerracotta
                            ? 'border-[#E8C5CB] bg-[#FAF0F2] text-[#9E505E]'
                            : 'border-[#C5D4E3] bg-[#EAF0F6] text-[#365675]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#365675] transition-colors group-hover:text-[#9E505E]">
                        {t.openCategory}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-[#182230] transition-colors group-hover:text-[#365675]">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {cat.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech rounded-md border border-[#DDE3EC] bg-[#F7F8FA] px-2.5 py-0.5 text-[11px] text-[#475569]"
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
