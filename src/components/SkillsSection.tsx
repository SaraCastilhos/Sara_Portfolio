import { useMemo, useState } from 'react';
import { ArrowUpRight, Terminal, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, SKILL_GROUPS, STUDY_EXERCISES } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { Language, Project, StudyExercise } from '../types';
import { MaskedHeading } from './MaskedHeading';
import { Reveal } from './Reveal';
import { WatercolorAtmosphere } from './WatercolorAtmosphere';

interface SkillsSectionProps {
  lang: Language;
  t: Translations['skills'];
  onOpenProject: (project: Project, list: Project[]) => void;
}

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

type SkillMatch =
  | { kind: 'project'; project: Project }
  | { kind: 'exercise'; exercise: StudyExercise };

function normalizeSkill(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function getMatchesForSkill(skillLabel: string): SkillMatch[] {
  const s = normalizeSkill(skillLabel);

  const matchProject = (p: Project): boolean => {
    const stack = (Array.isArray(p.stack) ? p.stack : [...p.stack.pt, ...p.stack.en]).map(
      normalizeSkill
    );
    const hasExact = (term: string) => stack.some((t) => t === term || t.includes(term));

    if (s === 'c') return stack.some((t) => t === 'c');
    if (s === 'javascript') return hasExact('javascript');
    if (s === 'typescript') return hasExact('typescript');
    if (s === 'html5') return hasExact('html5');
    if (s === 'css3') return hasExact('css3');
    if (s === 'bootstrap') return hasExact('bootstrap');
    if (s === 'tailwind css') return hasExact('tailwind');
    if (s === 'react') return hasExact('react');
    if (s === 'next.js') return hasExact('next.js');
    if (s === 'node.js') return hasExact('node.js');
    if (s === 'express') return hasExact('express');
    if (s.includes('rest'))
      return p.preview === 'api-social' || p.preview === 'api-store' || p.id === 'tmdb-movies';
    if (s === 'postgresql') return hasExact('postgresql') || hasExact('supabase');
    if (s === 'mysql') return hasExact('mysql');
    if (s === 'mongodb') return hasExact('mongodb');
    if (s.startsWith('figma')) return hasExact('figma');
    if (s === 'swagger') return hasExact('swagger');
    if (s === 'github' || s === 'git') return Boolean(p.links.github);
    return false;
  };

  const matchExercise = (ex: StudyExercise): boolean => {
    const tags = ex.tags.map(normalizeSkill);
    if (s === 'html5') return tags.includes('html5');
    if (s === 'css3') return tags.some((t) => t.includes('css'));
    if (s === 'github' || s === 'git') return Boolean(ex.github);
    return false;
  };

  const matchedProjects = PROJECTS.filter(matchProject).map(
    (project): SkillMatch => ({ kind: 'project', project })
  );
  const matchedExercises = STUDY_EXERCISES.filter(matchExercise).map(
    (exercise): SkillMatch => ({ kind: 'exercise', exercise })
  );

  return [...matchedProjects, ...matchedExercises];
}

export function SkillsSection({ lang, t, onOpenProject }: SkillsSectionProps) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const matches = useMemo(
    () => (selectedSkill ? getMatchesForSkill(selectedSkill) : []),
    [selectedSkill]
  );

  const matchedProjectsList = matches
    .filter((m): m is Extract<SkillMatch, { kind: 'project' }> => m.kind === 'project')
    .map((m) => m.project);

  const handleToggleSkill = (label: string) => {
    setSelectedSkill((prev) => (prev === label ? null : label));
  };

  return (
    <section
      id="habilidades"
      className="relative overflow-x-clip border-t border-[var(--border-subtle)] bg-[var(--bg-alt)] py-16 transition-colors duration-200 sm:py-24"
    >
      <WatercolorAtmosphere variant="sky" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <MaskedHeading className="font-serif-display text-[clamp(2.25rem,4.6vw,3.4rem)] leading-[1.02] font-normal tracking-[-0.03em] text-[var(--ink-primary)]">
            {t.heading}
          </MaskedHeading>
          <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
            {t.interactiveHint}
          </p>
        </div>

        {/* Soft Harmonious Interactive Skill Match Panel */}
        <AnimatePresence initial={false}>
          {selectedSkill && (
            <motion.div
              key="skill-match-panel"
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.26, ease: EXPO_OUT }}
              className="overflow-hidden"
            >
              <div className="rounded-xl border border-[var(--accent-blue-border)] bg-[var(--bg-surface)] p-5 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--accent-blue)]">
                      {t.appliedInLabel}
                    </span>
                    <span className="rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-3 py-0.5 font-mono-tech text-xs font-semibold text-[var(--accent-rose-ink)]">
                      {selectedSkill}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedSkill(null)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-3 py-1 font-mono-tech text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
                  >
                    <X className="h-3 w-3" />
                    {t.clearFilter}
                  </button>
                </div>

                {matches.length > 0 ? (
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {matches.map((match, mIdx) => {
                      if (match.kind === 'project') {
                        const p = match.project;
                        return (
                          <motion.button
                            key={p.id}
                            type="button"
                            data-cursor={lang === 'pt' ? 'Detalhes ↗' : 'Details ↗'}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22, delay: mIdx * 0.035, ease: EXPO_OUT }}
                            onClick={() => onOpenProject(p, matchedProjectsList)}
                            className="group flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] p-2 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)]/75"
                          >
                            <div className="h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                              {p.image ? (
                                <img
                                  src={p.image}
                                  alt=""
                                  loading="lazy"
                                  className={`h-full w-full ${
                                    p.presentation === 'mobile'
                                      ? 'bg-white object-contain p-0.5'
                                      : 'object-cover object-top'
                                  }`}
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center bg-[#0C182B] text-[#F47A9E]">
                                  <Terminal className="h-4 w-4" />
                                </div>
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="truncate text-xs font-semibold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue-ink)] sm:text-[13px]">
                                {p.title[lang]}
                              </div>
                              <div className="truncate font-mono-tech text-[10px] text-[var(--ink-muted)]">
                                {p.formatLabel[lang]}
                              </div>
                            </div>

                            <ArrowUpRight className="mr-1 h-3.5 w-3.5 shrink-0 text-[var(--accent-rose)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </motion.button>
                        );
                      }

                      const ex = match.exercise;
                      return (
                        <motion.a
                          key={ex.id}
                          href={ex.live ?? ex.github}
                          target="_blank"
                          rel="noreferrer"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, delay: mIdx * 0.035, ease: EXPO_OUT }}
                          className="group flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] p-2 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-rose-border)]"
                        >
                          {ex.image && (
                            <div className="h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                              <img
                                src={ex.image}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-cover object-top"
                              />
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-xs font-semibold text-[var(--ink-primary)] sm:text-[13px]">
                              {ex.title[lang]}
                            </div>
                            <div className="truncate font-mono-tech text-[10px] text-[var(--ink-muted)]">
                              {ex.tags.slice(0, 2).join(' · ')}
                            </div>
                          </div>
                          <ArrowUpRight className="mr-1 h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-[var(--ink-secondary)]">{t.academicFallback}</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clean Full-Width Horizontal Architectural Bands (zero orphan gaps, zero decorative numbering) */}
        <div className="mt-10 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-strong)]">
          {SKILL_GROUPS.map((group, idx) => {
            const isBlue = group.accent === 'blue';
            const items = group.items[lang];

            return (
              <Reveal
                key={group.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                distance={46}
                delayMs={Math.min(idx * 45, 200)}
              >
                <div className="group relative grid gap-5 py-7 transition-colors hover:bg-[var(--bg-surface)]/55 sm:px-4 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] origin-center scale-y-0 transition-transform duration-250 ease-out group-hover:scale-y-100 ${
                      isBlue ? 'bg-[var(--accent-blue)]' : 'bg-[var(--accent-rose)]'
                    }`}
                  />

                  {/* Left: Domain title + concise summary */}
                  <div className="lg:col-span-4">
                    <h3 className="font-serif-display text-xl font-medium tracking-[-0.015em] text-[var(--ink-primary)]">
                      {group.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] text-pretty">
                      {group.summary[lang]}
                    </p>
                  </div>

                  {/* Right: Balanced interactive technology pills */}
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => {
                        const isSelected = selectedSkill === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => handleToggleSkill(item)}
                            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.96] sm:text-[13px] ${
                              isSelected
                                ? isBlue
                                  ? 'border-[var(--btn-blue-bg)] bg-[var(--btn-blue-bg)] text-white shadow-xs'
                                  : 'border-[var(--btn-rose-bg)] bg-[var(--btn-rose-bg)] text-white shadow-xs'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-blue-border)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--accent-blue-ink)]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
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
