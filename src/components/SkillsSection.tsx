import { SKILL_GROUPS } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { Language } from '../types';
import { Reveal } from './Reveal';

interface SkillsSectionProps {
  lang: Language;
  t: Translations['skills'];
}

export function SkillsSection({ lang, t }: SkillsSectionProps) {
  return (
    <section
      id="habilidades"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-alt)] py-16 transition-colors duration-200 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2.5 font-serif-display text-3xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.65rem]">
              {t.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {t.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Clean editorial horizontal bands */}
        <div className="mt-12 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-strong)]">
          {SKILL_GROUPS.map((group, idx) => {
            const isBlue = group.accent === 'blue';

            return (
              <Reveal key={group.id} delayMs={Math.min(idx * 45, 220)}>
                <div className="grid gap-6 py-7 transition-colors hover:bg-[var(--bg-surface)]/55 sm:px-4 lg:grid-cols-12 lg:items-center lg:gap-10">
                  {/* Left: Editorial index + domain title + concise context */}
                  <div className="lg:col-span-5">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-serif-display text-base italic ${
                          isBlue ? 'text-[var(--accent-blue)]' : 'text-[var(--accent-rose)]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-serif-display text-xl font-medium text-[var(--ink-primary)]">
                        {group.title[lang]}
                      </h3>
                    </div>
                    <p className="mt-2 pl-7 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {group.summary[lang]}
                    </p>
                  </div>

                  {/* Right: Crisp dot-separated typographic technologies */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5">
                      {group.items[lang].map((item, itemIdx) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-3 text-sm font-medium text-[var(--ink-primary)]"
                        >
                          <span>{item}</span>
                          {itemIdx < group.items[lang].length - 1 && (
                            <span
                              aria-hidden="true"
                              className={`h-1 w-1 rounded-full ${
                                isBlue ? 'bg-[var(--accent-blue)]/55' : 'bg-[var(--accent-rose)]/65'
                              }`}
                            />
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
