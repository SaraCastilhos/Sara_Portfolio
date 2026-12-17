import { SKILL_GROUPS } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { Language } from '../types';

interface SkillsSectionProps {
  lang: Language;
  t: Translations['skills'];
}

export function SkillsSection({ lang, t }: SkillsSectionProps) {
  return (
    <section id="habilidades" className="border-t border-[#C8D9EA] bg-[#F4F7FB] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#3B82C4]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-serif-display text-3xl font-medium tracking-tight text-[#132238] sm:text-4xl">
            {t.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3E526A] sm:text-base">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className={`rounded-2xl border border-[#C8D9EA] bg-white p-5 shadow-[0_10px_26px_-22px_rgba(19,34,56,0.18)] ${
                group.accent === 'blue' ? 'border-t-[3px] border-t-[#1E4E8C]' : 'border-t-[3px] border-t-[#3B82C4]'
              }`}
            >
              <h3 className="text-sm font-semibold text-[#132238]">{group.title[lang]}</h3>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`font-mono-tech rounded-lg border px-2.5 py-1 text-xs ${
                      group.accent === 'blue'
                        ? 'border-[#B8D1EA] bg-[#E6F0FA] text-[#173D6E]'
                        : 'border-[#CFE1F2] bg-[#F2F7FC] text-[#265A8E]'
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
