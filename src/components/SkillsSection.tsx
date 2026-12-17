import { SKILL_GROUPS } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { Language } from '../types';

interface SkillsSectionProps {
  lang: Language;
  t: Translations['skills'];
}

export function SkillsSection({ lang, t }: SkillsSectionProps) {
  return (
    <section id="habilidades" className="border-t border-[#DDE3EC] bg-[#F7F8FA] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#365675]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#182230] sm:text-3xl">
            {t.heading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className={`rounded-2xl border border-[#DDE3EC] bg-[#FCFDFE] p-5 ${
                group.accent === 'blue' ? 'border-t-[3px] border-t-[#365675]' : 'border-t-[3px] border-t-[#B86472]'
              }`}
            >
              <h3 className="text-sm font-semibold text-[#182230]">{group.title[lang]}</h3>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`font-mono-tech rounded-lg border px-2.5 py-1 text-xs ${
                      group.accent === 'blue'
                        ? 'border-[#C5D4E3] bg-[#EAF0F6] text-[#2A4560]'
                        : 'border-[#E8C5CB] bg-[#FAF0F2] text-[#8C414E]'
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
