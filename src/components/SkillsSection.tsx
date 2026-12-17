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
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 transition-colors duration-200 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              {t.heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {t.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.id} delayMs={idx * 55}>
              <div
                className={`card-lift h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 ${
                  group.accent === 'blue'
                    ? 'border-t-[3px] border-t-[var(--accent-blue)]'
                    : 'border-t-[3px] border-t-[var(--accent-rose)]'
                }`}
              >
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                  {group.title[lang]}
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`font-mono-tech rounded-lg border px-2.5 py-1 text-xs ${
                        group.accent === 'blue'
                          ? 'border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] text-[var(--accent-blue-ink)]'
                          : 'border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] text-[var(--accent-rose-ink)]'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
