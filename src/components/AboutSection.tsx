import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase, ExternalLink, Globe, GraduationCap, Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';
import { MaskedHeading } from './MaskedHeading';
import { Reveal } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  about: Translations['about'];
  onScrollToSection?: (target: string) => void;
}

type EventFilter = 'all' | 'hackathon' | 'event';

const SNAPPY_SPRING = { type: 'spring' as const, stiffness: 460, damping: 34 };
const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function AboutSection({ about, onScrollToSection }: AboutSectionProps) {
  const [eventFilter, setEventFilter] = useState<EventFilter>('all');
  const [activePillar, setActivePillar] = useState<number>(0);
  const [activeChapter, setActiveChapter] = useState<string>('sobre-historia');
  const sectionRef = useRef<HTMLElement>(null);
  const railTrackRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const ridingDotRef = useRef<HTMLDivElement>(null);

  const filteredEvents =
    eventFilter === 'all'
      ? about.events
      : about.events.filter((ev) => ev.kind === eventFilter);

  const eventTabs: { id: EventFilter; label: string }[] = [
    { id: 'all', label: about.eventFilterAll },
    { id: 'hackathon', label: about.eventFilterHackathon },
    { id: 'event', label: about.eventFilterCommunity },
  ];

  // Scrubbed vertical chapter progress rail + riding coral dot on desktop
  useEffect(() => {
    const section = sectionRef.current;
    const progressLine = progressLineRef.current;
    const ridingDot = ridingDotRef.current;
    if (!section || !progressLine) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          progressLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 28%',
              end: 'bottom 78%',
              scrub: 0.35,
            },
          }
        );

        if (ridingDot && railTrackRef.current) {
          const track = railTrackRef.current;
          gsap.fromTo(
            ridingDot,
            { y: 0 },
            {
              y: () => track.clientHeight,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 28%',
                end: 'bottom 78%',
                scrub: 0.35,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Refresh ScrollTrigger when accordion or events list changes height
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [eventFilter, activePillar]);

  // Track active chapter cleanly via IntersectionObserver
  useEffect(() => {
    const chapterIds = about.chapters.map((c) => c.id);
    const elements = chapterIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -50% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [about.chapters]);

  const handleJumpToChapter = (id: string) => {
    setActiveChapter(id);
    if (onScrollToSection) {
      onScrollToSection(`#${id}`);
      return;
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 transition-colors duration-200 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Sticky Editorial Split */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <MaskedHeading className="font-serif-display text-[clamp(2.25rem,4.6vw,3.4rem)] leading-[1.02] font-normal tracking-[-0.03em] text-[var(--ink-primary)]">
              {about.heading}
            </MaskedHeading>

            {/* Vertical Chapter Navigation Rail with Live Riding Coral Dot */}
            <nav aria-label={about.heading} className="relative mt-8 hidden pl-5 lg:block">
              <div
                ref={railTrackRef}
                aria-hidden="true"
                className="absolute top-1 bottom-1 left-0 w-px bg-[var(--border-strong)]"
              >
                <div
                  ref={progressLineRef}
                  className="h-full w-[1.5px] -translate-x-[0.25px] origin-top scale-y-0 bg-[var(--accent-rose)] will-change-transform"
                />
                <div
                  ref={ridingDotRef}
                  className="absolute top-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--bg-canvas)] bg-[var(--accent-rose)] shadow-[0_0_0_3px_var(--accent-rose-tint)] will-change-transform"
                />
              </div>
              <ul className="space-y-1.5">
                {about.chapters.map((chapter) => {
                  const isActive = activeChapter === chapter.id;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => handleJumpToChapter(chapter.id)}
                        className={`relative inline-flex cursor-pointer items-center rounded-full px-3 py-1 text-left text-sm transition-colors ${
                          isActive
                            ? 'font-semibold text-[var(--ink-primary)]'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="about-chapter-pill"
                            transition={SNAPPY_SPRING}
                            className="absolute inset-0 rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)]/85"
                          />
                        )}
                        <span className="relative z-10">{chapter.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Right Scrolling Narrative Column */}
          <div className="space-y-12 lg:col-span-7">
            {/* História */}
            <Reveal delayMs={40}>
              <div id="sobre-historia" className="scroll-mt-28 space-y-4">
                <p className="max-w-[58ch] text-[15px] leading-[1.78] text-[var(--ink-primary)] text-pretty sm:text-[17px]">
                  {about.bio1}
                </p>
                <p className="max-w-[58ch] text-sm leading-[1.78] text-[var(--ink-secondary)] text-pretty sm:text-base">
                  {about.bio2}
                </p>
              </div>
            </Reveal>

            {/* Como penso — Soft Harmonious Interactive Accordion */}
            <Reveal delayMs={70}>
              <div id="sobre-principios" className="scroll-mt-28">
                <p className="mb-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent-rose)]">
                  {about.pillarsTitle}
                </p>

                <div className="space-y-2.5">
                  {about.pillars.map((pillar, idx) => {
                    const isActive = activePillar === idx;
                    return (
                      <div
                        key={pillar.title}
                        className={`relative overflow-hidden rounded-xl border transition-colors duration-200 ${
                          isActive
                            ? 'border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)]/65 text-[var(--ink-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute top-0 bottom-0 left-0 w-[3px] bg-[var(--accent-rose)]"
                          />
                        )}

                        <button
                          type="button"
                          aria-expanded={isActive}
                          onClick={() => setActivePillar(idx)}
                          className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                        >
                          <span className="font-serif-display text-lg font-medium tracking-[-0.015em] sm:text-[19px]">
                            {pillar.title}
                          </span>
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isActive
                                ? 'border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] text-[var(--accent-rose)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] text-[var(--ink-muted)]'
                            }`}
                          >
                            {isActive ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.24, ease: EXPO_OUT }}
                              className="overflow-hidden"
                            >
                              <p className="max-w-[58ch] px-5 pt-0 pb-4.5 text-sm leading-relaxed text-[var(--ink-secondary)] text-pretty">
                                {pillar.body}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Trajetória — Clean Light 2-Column Hairline Ledger + EF SET Strip */}
            <Reveal delayMs={100}>
              <div id="sobre-trajetoria" className="scroll-mt-28">
                <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent-blue)]">
                  {about.journeyTitle}
                </h3>

                <div className="mt-4 grid border-y border-[var(--border-strong)] sm:grid-cols-2 sm:divide-x sm:divide-[var(--border-subtle)]">
                  {/* Education */}
                  <div className="border-t-2 border-t-[var(--accent-blue)] py-6 sm:pr-6">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-blue)]">
                        <GraduationCap className="h-4 w-4 shrink-0" />
                        {about.educationTitle}
                      </span>
                      <span className="whitespace-nowrap font-mono-tech text-[11px] text-[var(--ink-muted)] tabular-nums">
                        {about.educationPeriod}
                      </span>
                    </div>
                    <h4 className="mt-4 font-serif-display text-lg leading-snug font-medium text-[var(--ink-primary)]">
                      {about.educationCourse}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {about.educationSchool}
                    </p>
                  </div>

                  {/* Work Experience */}
                  <div className="border-t-2 border-t-[var(--accent-rose)] py-6 sm:pl-6">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-rose)]">
                        <Briefcase className="h-4 w-4 shrink-0" />
                        {about.experienceTitle}
                      </span>
                      <span className="whitespace-nowrap font-mono-tech text-[11px] text-[var(--ink-muted)] tabular-nums">
                        {about.experiencePeriod}
                      </span>
                    </div>
                    <h4 className="mt-4 font-serif-display text-lg leading-snug font-medium text-[var(--ink-primary)]">
                      {about.experienceRole}
                    </h4>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-rose)]">
                      {about.experienceCompany}
                    </p>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13px]">
                      {about.experienceBullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-blue)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Languages verification strip */}
                <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] py-4 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--accent-blue)]">
                      <Globe className="h-3.5 w-3.5" />
                      {about.languagesTitle}
                    </span>
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      {about.englishLabel}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-secondary)]">
                    <span>{about.englishDetail}</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={PROFILE.efsetCert}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-underline inline-flex items-center gap-1 font-semibold text-[var(--accent-rose)]"
                    >
                      {about.englishCertLink}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Full-Width Events Chronicle (clean hairline-divided list, zero counts/numbers) */}
        <Reveal delayMs={80}>
          <div id="sobre-comunidade" className="scroll-mt-28 mt-16 border-t border-[var(--border-strong)] pt-12 sm:mt-20">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="flex items-center gap-2 font-serif-display text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[1.75rem]">
                <Award className="h-5 w-5 text-[var(--accent-rose)]" />
                <h3>{about.eventsTitle}</h3>
              </div>

              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={about.eventsTitle}>
                {eventTabs.map((tab) => {
                  const active = eventFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setEventFilter(tab.id)}
                      className={`relative inline-flex cursor-pointer items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-transparent text-white'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="events-filter-pill"
                          transition={SNAPPY_SPRING}
                          className="absolute inset-0 rounded-full bg-[var(--btn-blue-bg)]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.ul
                key={eventFilter}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EXPO_OUT }}
                className="mt-7 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-strong)]"
              >
                {filteredEvents.map((ev) => {
                  const isHackathon = ev.kind === 'hackathon';
                  return (
                    <li
                      key={ev.name}
                      className="group relative grid gap-3 py-4.5 transition-colors hover:bg-[var(--bg-surface)]/80 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-3"
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] origin-center scale-y-0 transition-transform duration-200 group-hover:scale-y-100 ${
                          isHackathon ? 'bg-[var(--accent-rose)]' : 'bg-[var(--accent-blue)]'
                        }`}
                      />

                      <div className="sm:col-span-2">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-[0.06em] ${
                            isHackathon
                              ? 'border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] text-[var(--accent-rose-ink)]'
                              : 'border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] text-[var(--accent-blue-ink)]'
                          }`}
                        >
                          {isHackathon ? about.eventBadgeHackathon : about.eventBadgeCommunity}
                        </span>
                      </div>

                      <div className="sm:col-span-7">
                        <h4 className="font-serif-display text-[17px] leading-snug font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)]">
                          {ev.name}
                        </h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13px]">
                          {ev.detail}
                        </p>
                      </div>

                      <div className="flex sm:col-span-3 sm:justify-end">
                        {ev.certUrl ? (
                          <a
                            href={ev.certUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="editorial-underline inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-rose)]"
                          >
                            {about.eventCertLink}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)] tabular-nums">
                            2026
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </motion.ul>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
