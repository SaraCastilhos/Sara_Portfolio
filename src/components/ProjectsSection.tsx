import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Figma,
  Github,
  LayoutGrid,
  List,
  MoveRight,
  Pause,
  Play,
  Terminal,
} from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { PROJECTS, STUDY_EXERCISES } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { CategoryRoute, Language, Project, StudyExercise } from '../types';
import { Magnetic } from './Magnetic';
import { MaskedHeading } from './MaskedHeading';
import { ProjectPreview } from './ProjectPreview';
import { Reveal } from './Reveal';
import { WatercolorAtmosphere } from './WatercolorAtmosphere';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  lang: Language;
  t: Translations['projects'];
  activeCatalogFilter: CategoryRoute;
  onCatalogFilterChange: (next: CategoryRoute) => void;
  onOpenCategory: (category: CategoryRoute) => void;
  onOpenProject: (project: Project, list: Project[]) => void;
  isModalOpen?: boolean;
}

const FEATURED_IDS = ['inova', 'fhdod', 'roammates', 'rpg-masmorra', 'morary'];
const SNAPPY_SPRING = { type: 'spring' as const, stiffness: 460, damping: 34 };
const EXPO_OUT = [0.16, 1, 0.3, 1] as const;
const AUTO_ADVANCE_MS = 6500;
const INITIAL_DESKTOP_ROWS = 6;

const FEATURED_MOODS: Record<string, { primary: string; secondary: string }> = {
  inova: {
    primary: 'rgba(29, 78, 137, 0.16)',
    secondary: 'rgba(223, 74, 116, 0.13)',
  },
  fhdod: {
    primary: 'rgba(13, 148, 136, 0.15)',
    secondary: 'rgba(59, 130, 246, 0.13)',
  },
  roammates: {
    primary: 'rgba(14, 165, 233, 0.15)',
    secondary: 'rgba(244, 114, 182, 0.13)',
  },
  'rpg-masmorra': {
    primary: 'rgba(99, 102, 241, 0.16)',
    secondary: 'rgba(223, 74, 116, 0.15)',
  },
  morary: {
    primary: 'rgba(223, 74, 116, 0.15)',
    secondary: 'rgba(127, 184, 242, 0.14)',
  },
};

type CatalogRow =
  | { kind: 'project'; key: string; project: Project }
  | { kind: 'exercise'; key: string; exercise: StudyExercise };

export function ProjectsSection({
  lang,
  t,
  activeCatalogFilter,
  onCatalogFilterChange,
  onOpenCategory,
  onOpenProject,
  isModalOpen = false,
}: ProjectsSectionProps) {
  const featuredList = FEATURED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
    (p): p is Project => Boolean(p)
  );

  const [activeFeaturedIdx, setActiveFeaturedIdx] = useState(0);
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true);
  const [stagePaused, setStagePaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showAllDesktop, setShowAllDesktop] = useState(false);
  const [catalogView, setCatalogView] = useState<'grid' | 'list'>('grid');
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);
  const [hoveredPreview, setHoveredPreview] = useState<{
    src: string;
    alt: string;
    isMobile: boolean;
  } | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);

  const activeFeatured = featuredList[activeFeaturedIdx] ?? featuredList[0];
  const activeMood = FEATURED_MOODS[activeFeatured.id] ?? FEATURED_MOODS.inova;
  const isStageInView = useInView(stageRef, { amount: 0.25 });
  const isAutoRunning =
    autoPlayEnabled && !stagePaused && !reducedMotion && !isModalOpen && isStageInView;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Scroll-scrubbed dynamic entrance on Featured Stage (desktop)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          stage,
          { scale: 0.965, y: 24 },
          {
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: stage,
              start: 'top 94%',
              end: 'top 54%',
              scrub: 0.45,
            },
          }
        );
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  // Smart auto-advance timer (pauses on hover, focus, hidden tab, or reduced motion)
  useEffect(() => {
    if (!isAutoRunning) return;

    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      setActiveFeaturedIdx((prev) => (prev + 1) % featuredList.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearTimeout(timer);
  }, [activeFeaturedIdx, isAutoRunning, featuredList.length]);

  // Reset desktop expanded state & mobile carousel dot when switching category tabs
  useEffect(() => {
    setShowAllDesktop(false);
    setMobileActiveIdx(0);
    if (mobileCarouselRef.current) {
      mobileCarouselRef.current.scrollLeft = 0;
    }
  }, [activeCatalogFilter]);

  // Keep ScrollTrigger coordinates accurate after catalog height changes
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [activeCatalogFilter, showAllDesktop, catalogView]);

  const handleCardSpotlight = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleMobileCarouselScroll = () => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const stride = firstCard.offsetWidth + 16; // gap-4 = 16px
    if (stride <= 0) return;
    const nextIdx = Math.round(el.scrollLeft / stride);
    setMobileActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  };

  const scrollToMobileCard = (idx: number) => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft - 16, behavior: 'smooth' });
    setMobileActiveIdx(idx);
  };

  const handlePrevFeatured = () => {
    setActiveFeaturedIdx((prev) => (prev - 1 + featuredList.length) % featuredList.length);
  };

  const handleNextFeatured = () => {
    setActiveFeaturedIdx((prev) => (prev + 1) % featuredList.length);
  };

  // Setup gsap.quickTo for smooth floating catalog preview (desktop fine-pointer only)
  useEffect(() => {
    const el = floatRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    quickXRef.current = gsap.quickTo(el, 'x', { duration: 0.32, ease: 'power3.out' });
    quickYRef.current = gsap.quickTo(el, 'y', { duration: 0.32, ease: 'power3.out' });

    const hideOnScroll = () => setHoveredPreview(null);
    window.addEventListener('scroll', hideOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', hideOnScroll);
    };
  }, []);

  const handleRowPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    quickXRef.current?.(e.clientX + 24);
    quickYRef.current?.(e.clientY - 78);
  };

  const handleRowPointerEnter = (
    e: React.PointerEvent<HTMLElement>,
    src?: string,
    alt?: string,
    isMobile = false
  ) => {
    if (e.pointerType !== 'mouse' || !src || !alt) {
      setHoveredPreview(null);
      return;
    }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    if (floatRef.current) {
      gsap.set(floatRef.current, { x: e.clientX + 24, y: e.clientY - 78 });
    }
    setHoveredPreview({ src, alt, isMobile });
  };

  const catalogTabs: { id: CategoryRoute; label: string }[] = [
    { id: 'all', label: t.allTabLabel },
    ...t.categories.map((cat) => ({
      id: cat.id as CategoryRoute,
      label: cat.title,
    })),
  ];

  const catalogRows: CatalogRow[] =
    activeCatalogFilter === 'all'
      ? [
          ...PROJECTS.map((project): CatalogRow => ({ kind: 'project', key: project.id, project })),
          ...STUDY_EXERCISES.map(
            (exercise): CatalogRow => ({ kind: 'exercise', key: exercise.id, exercise })
          ),
        ]
      : activeCatalogFilter === 'exercises'
        ? STUDY_EXERCISES.map(
            (exercise): CatalogRow => ({ kind: 'exercise', key: exercise.id, exercise })
          )
        : PROJECTS.filter((p) => p.category === activeCatalogFilter).map(
            (project): CatalogRow => ({ kind: 'project', key: project.id, project })
          );

  const visibleProjectsList = catalogRows
    .filter((r): r is Extract<CatalogRow, { kind: 'project' }> => r.kind === 'project')
    .map((r) => r.project);

  const canExpandDesktop =
    activeCatalogFilter === 'all' && catalogRows.length > INITIAL_DESKTOP_ROWS;
  const desktopRows =
    canExpandDesktop && !showAllDesktop
      ? catalogRows.slice(0, INITIAL_DESKTOP_ROWS)
      : catalogRows;

  const stackOf = (p: Project) => (Array.isArray(p.stack) ? p.stack : p.stack[lang]);

  return (
    <section
      id="projetos"
      className="relative overflow-x-clip bg-[var(--bg-alt)] py-16 transition-colors duration-200 sm:py-24"
    >
      <WatercolorAtmosphere variant="sides" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Header with Masked Typographic Reveal */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <MaskedHeading className="font-serif-display text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[1.02] font-normal tracking-[-0.03em] text-[var(--ink-primary)]">
            {t.heading}
          </MaskedHeading>

          <Magnetic strength={9}>
            <button
              type="button"
              onClick={() => onOpenCategory('all')}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-blue)] hover:bg-[var(--btn-blue-bg)] hover:text-white sm:text-sm active:scale-[0.98]"
            >
              {t.viewAllBtn}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </Magnetic>
        </div>

        {/* PART A — Dynamic Interactive Featured Showcase with Per-Project Ambient Aura */}
        <div className="relative mt-8">
          {/* Soft Ambient Color Mood Wash behind Featured Stage (zero heavy dark blocks) */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(62% 72% at 22% 28%, ${activeMood.primary}, transparent 72%), radial-gradient(52% 65% at 84% 76%, ${activeMood.secondary}, transparent 74%)`,
            }}
            className="pointer-events-none absolute -inset-4 -z-0 rounded-3xl opacity-90 blur-2xl transition-all duration-700"
          />

          <div
            ref={stageRef}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setStagePaused(true);
            }}
            onPointerLeave={() => setStagePaused(false)}
            onFocusCapture={() => setStagePaused(true)}
            onBlurCapture={() => setStagePaused(false)}
            style={{ boxShadow: 'var(--card-shadow-hover)' }}
            className="relative z-10 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] [overflow-anchor:none] will-change-transform"
          >
          {/* Stage Toolbar + Live Auto-Advance Progress Hairline */}
          <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-rose)]" />
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink-primary)]">
                {t.featuredLabel}
              </span>
              <span className="hidden truncate font-mono-tech text-[11px] text-[var(--ink-muted)] sm:inline">
                — {activeFeatured.formatLabel[lang]}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setAutoPlayEnabled((prev) => !prev)}
                  aria-label={autoPlayEnabled ? t.pauseAuto : t.playAuto}
                  title={autoPlayEnabled ? t.pauseAuto : t.playAuto}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] active:scale-95"
                >
                  {autoPlayEnabled ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={handlePrevFeatured}
                aria-label={t.prevLabel}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)] active:scale-95"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleNextFeatured}
                aria-label={t.nextLabel}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)] active:scale-95"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Animated Coral Progress Bar */}
            {isAutoRunning && (
              <motion.span
                key={`progress-${activeFeaturedIdx}`}
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-rose)]"
              />
            )}
          </div>

          {/* Stage Split — Locked height on desktop prevents any scroll jump during transitions */}
          <div className="grid lg:h-[530px] lg:grid-cols-12 lg:items-stretch">
            {/* Main Visual Stage */}
            <div className="flex min-h-0 flex-col border-b border-[var(--border-subtle)] lg:col-span-7 lg:h-full lg:border-r lg:border-b-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeatured.id}
                  initial={{ opacity: 0.4, clipPath: 'inset(0% 0% 6% 0%)' }}
                  animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0.35, clipPath: 'inset(4% 0% 0% 0%)' }}
                  transition={{ duration: 0.24, ease: EXPO_OUT }}
                  className="flex h-full min-h-0 flex-1 flex-col"
                >
                  <ProjectPreview
                    project={activeFeatured}
                    lang={lang}
                    t={t}
                    size="spotlight"
                    instanceId="stage"
                    surface="default"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Interactive Selector Rail (Desktop — mathematically fixed height, 0px shift) */}
            <div className="hidden min-h-0 flex-col divide-y divide-[var(--border-subtle)] lg:col-span-5 lg:flex lg:h-full lg:overflow-hidden">
              {featuredList.map((project, idx) => {
                const isActive = idx === activeFeaturedIdx;
                const stack = stackOf(project);
                return (
                  <div
                    key={project.id}
                    className={`relative flex min-h-0 flex-col transition-colors ${
                      isActive
                        ? 'flex-1 bg-[var(--bg-surface-soft)]/70'
                        : 'shrink-0 hover:bg-[var(--bg-surface-soft)]/45'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="featured-stage-bar"
                        transition={SNAPPY_SPRING}
                        className="absolute top-0 bottom-0 left-0 w-[3px] bg-[var(--accent-rose)]"
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveFeaturedIdx(idx)}
                      className="flex w-full shrink-0 cursor-pointer items-center justify-between gap-3 px-5 py-3 text-left"
                    >
                      <span
                        className={`truncate font-serif-display text-[17px] font-medium transition-colors ${
                          isActive
                            ? 'text-[var(--ink-primary)]'
                            : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {project.title[lang]}
                      </span>
                      {project.badge && isActive && (
                        <span className="shrink-0 rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-rose-ink)]">
                          {project.badge[lang]}
                        </span>
                      )}
                    </button>

                    {isActive && (
                      <motion.div
                        key={`panel-${project.id}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: EXPO_OUT }}
                        className="flex min-h-0 flex-1 flex-col justify-between overflow-y-auto px-5 pt-0 pb-4"
                      >
                        <div className="space-y-3">
                          <p className="text-[13px] leading-relaxed text-[var(--ink-secondary)] text-pretty">
                            {project.summary[lang]}
                          </p>

                          <ul className="space-y-1 text-xs text-[var(--ink-secondary)]">
                            {project.highlights[lang].slice(0, 2).map((point) => (
                              <li key={point} className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-rose)]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-1.5">
                            {stack.slice(0, 5).map((tech) => (
                              <span
                                key={tech}
                                className="font-mono-tech rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {project.links.live && (
                              <a
                                href={project.links.live}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--btn-rose-hover)]"
                              >
                                {t.liveBtn}
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            )}
                            {project.links.github && (
                              <a
                                href={project.links.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--ink-primary)]"
                              >
                                <Github className="h-3 w-3" />
                                {t.codeBtn}
                              </a>
                            )}
                            {project.links.figma && (
                              <a
                                href={project.links.figma}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-3 py-1 text-[11px] font-medium text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)]"
                              >
                                <Figma className="h-3 w-3" />
                                {t.figmaBtn}
                              </a>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenProject(project, featuredList)}
                            className="group/cs inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--btn-blue-bg)] hover:text-white"
                          >
                            <span>{t.detailsBtn}</span>
                            <ArrowUpRight className="h-3 w-3 transition-transform group-hover/cs:translate-x-0.5 group-hover/cs:-translate-y-0.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile Active Details + Title Selector Pills (stable min-height) */}
            <div className="flex min-h-[260px] flex-col justify-between space-y-4 p-5 lg:hidden">
              <div className="flex flex-wrap gap-1.5">
                {featuredList.map((project, idx) => {
                  const isActive = idx === activeFeaturedIdx;
                  const shortTitle = project.title[lang].split('—')[0].trim();
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveFeaturedIdx(idx)}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-[var(--accent-rose)] bg-[var(--accent-rose-tint)] text-[var(--accent-rose-ink)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      {shortTitle}
                    </button>
                  );
                })}
              </div>

              <div>
                <h3 className="font-serif-display text-2xl leading-tight font-medium text-[var(--ink-primary)]">
                  {activeFeatured.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {activeFeatured.summary[lang]}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {stackOf(activeFeatured).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  {activeFeatured.links.live && (
                    <a
                      href={activeFeatured.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      {t.liveBtn}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {activeFeatured.links.github && (
                    <a
                      href={activeFeatured.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      {t.codeBtn}
                    </a>
                  )}
                  {activeFeatured.links.figma && (
                    <a
                      href={activeFeatured.links.figma}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-3 py-1.5 text-xs font-medium text-[var(--accent-blue-ink)]"
                    >
                      <Figma className="h-3.5 w-3.5" />
                      {t.figmaBtn}
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProject(activeFeatured, featuredList)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-blue-ink)]"
                >
                  <span>{t.detailsBtn}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* PART B — Catalog: Swipeable Deck (Mobile) + Visual Grid / Hover-Preview List (Desktop) */}
        <div id="catalogo" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <MaskedHeading
              as="h3"
              className="font-serif-display text-2xl font-medium tracking-[-0.02em] text-[var(--ink-primary)] sm:text-3xl"
            >
              {t.catalogHeading}
            </MaskedHeading>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label={t.catalogHeading}
              >
                {catalogTabs.map((tab) => {
                  const isActive = activeCatalogFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onCatalogFilterChange(tab.id)}
                      className={`relative inline-flex cursor-pointer items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'border-transparent text-white'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="catalog-filter-pill"
                          transition={SNAPPY_SPRING}
                          className="absolute inset-0 rounded-full bg-[var(--btn-blue-bg)]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop View Switcher: Visual Grid vs Editorial List */}
              <div
                className="hidden items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 md:inline-flex"
                role="group"
                aria-label="Catalog layout"
              >
                <button
                  type="button"
                  onClick={() => setCatalogView('grid')}
                  aria-pressed={catalogView === 'grid'}
                  aria-label={t.gridViewLabel}
                  title={t.gridViewLabel}
                  className={`relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors ${
                    catalogView === 'grid'
                      ? 'text-white'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {catalogView === 'grid' && (
                    <motion.span
                      layoutId="catalog-view-pill"
                      transition={SNAPPY_SPRING}
                      className="absolute inset-0 rounded-full bg-[var(--accent-rose)]"
                    />
                  )}
                  <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogView('list')}
                  aria-pressed={catalogView === 'list'}
                  aria-label={t.listViewLabel}
                  title={t.listViewLabel}
                  className={`relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors ${
                    catalogView === 'list'
                      ? 'text-white'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {catalogView === 'list' && (
                    <motion.span
                      layoutId="catalog-view-pill"
                      transition={SNAPPY_SPRING}
                      className="absolute inset-0 rounded-full bg-[var(--accent-rose)]"
                    />
                  )}
                  <List className="relative z-10 h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile (< md): Horizontal Swipeable Card Carousel with Live Dots */}
          <div className="mt-6 md:hidden">
            <div className="mb-3 flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
              <span>{t.swipeHint}</span>
              <MoveRight className="h-3.5 w-3.5 text-[var(--accent-rose)]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                ref={mobileCarouselRef}
                onScroll={handleMobileCarouselScroll}
                key={`mobile-${activeCatalogFilter}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.22, ease: EXPO_OUT }}
                className="carousel-scroll -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3"
              >
                {catalogRows.map((row) => {
                  if (row.kind === 'project') {
                    const p = row.project;
                    const stack = stackOf(p);
                    return (
                      <article
                        key={row.key}
                        onClick={() => onOpenProject(p, visibleProjectsList)}
                        className="flex w-[80vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-soft)]">
                          {p.image ? (
                            <img
                              src={p.image}
                              alt={p.title[lang]}
                              loading="lazy"
                              className={`h-full w-full ${
                                p.presentation === 'mobile'
                                  ? 'bg-white object-contain p-2'
                                  : 'object-cover object-top'
                              }`}
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#0C182B] text-[#A5CEF7]">
                              <Terminal className="h-6 w-6 text-[#F47A9E]" />
                              <span className="font-mono-tech text-[11px]">{p.formatLabel[lang]}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col p-4">
                          <span className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--accent-blue)]">
                            {p.formatLabel[lang]}
                          </span>
                          <h4 className="mt-1 font-serif-display text-lg leading-snug font-medium text-[var(--ink-primary)]">
                            {p.title[lang]}
                          </h4>

                          <div className="mt-3 flex flex-wrap gap-1">
                            {stack.slice(0, 3).map((tech) => (
                              <span
                                key={tech}
                                className="font-mono-tech rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-1.5 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div
                            className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex items-center gap-1.5">
                              {p.links.github && (
                                <a
                                  href={p.links.github}
                                  target="_blank"
                                  rel="noreferrer"
                                  aria-label={t.codeBtn}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] text-[var(--ink-secondary)]"
                                >
                                  <Github className="h-3.5 w-3.5" />
                                </a>
                              )}
                              {p.links.figma && (
                                <a
                                  href={p.links.figma}
                                  target="_blank"
                                  rel="noreferrer"
                                  aria-label={t.figmaBtn}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] text-[var(--accent-blue-ink)]"
                                >
                                  <Figma className="h-3.5 w-3.5" />
                                </a>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => onOpenProject(p, visibleProjectsList)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-3 py-1 text-xs font-semibold text-[var(--accent-blue-ink)]"
                            >
                              <span>{t.detailsBtn}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  }

                  const ex = row.exercise;
                  return (
                    <article
                      key={row.key}
                      className="flex w-[80vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs"
                    >
                      {ex.image && (
                        <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-soft)]">
                          <img
                            src={ex.image}
                            alt={ex.title[lang]}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-4">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--accent-blue)]">
                          {t.categories.find((c) => c.id === 'exercises')?.title}
                        </span>
                        <h4 className="mt-1 font-serif-display text-lg leading-snug font-medium text-[var(--ink-primary)]">
                          {ex.title[lang]}
                        </h4>
                        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {ex.description[lang]}
                        </p>
                        <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                          {ex.live && (
                            <a
                              href={ex.live}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-2.5 py-1 text-xs font-semibold text-white"
                            >
                              {t.liveBtn}
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                          <a
                            href={ex.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            {t.codeBtn}
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Live Scroll-Synced Pagination Dots */}
            {catalogRows.length > 1 && (
              <div className="mt-2.5 flex items-center justify-center gap-1.5" aria-hidden="true">
                {catalogRows.map((row, idx) => {
                  const isCurrent = idx === Math.min(mobileActiveIdx, catalogRows.length - 1);
                  return (
                    <button
                      key={`dot-${row.key}`}
                      type="button"
                      tabIndex={-1}
                      onClick={() => scrollToMobileCard(idx)}
                      className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                        isCurrent
                          ? 'w-5 bg-[var(--accent-rose)]'
                          : 'w-1.5 bg-[var(--border-strong)] hover:bg-[var(--accent-blue)]'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Desktop (>= md): Visual Card Grid (default) OR Editorial Hover-Preview List */}
          <div className="hidden md:block">
            <AnimatePresence mode="wait">
              {catalogView === 'grid' ? (
                <motion.div
                  key={`desktop-grid-${activeCatalogFilter}-${showAllDesktop ? 'all' : 'short'}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EXPO_OUT }}
                  className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
                >
                  {desktopRows.map((row, rowIdx) => {
                    const cardDir = rowIdx % 3 === 0 ? 'left' : rowIdx % 3 === 2 ? 'right' : 'up';
                    if (row.kind === 'project') {
                      const p = row.project;
                      const stack = stackOf(p);
                      return (
                        <Reveal
                          key={row.key}
                          direction={cardDir}
                          distance={44}
                          delayMs={Math.min((rowIdx % 3) * 65, 160)}
                          className="h-full"
                        >
                        <article
                          data-cursor={`${t.detailsBtn} ↗`}
                          onPointerMove={handleCardSpotlight}
                          onClick={() => onOpenProject(p, visibleProjectsList)}
                          className="spotlight-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-blue-border)]"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-soft)]">
                            {p.image ? (
                              <img
                                src={p.image}
                                alt={p.title[lang]}
                                loading="lazy"
                                className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                                  p.presentation === 'mobile'
                                    ? 'bg-white object-contain p-3'
                                    : 'object-cover object-top'
                                }`}
                              />
                            ) : (
                              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#0C182B] text-[#A5CEF7] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                                <Terminal className="h-7 w-7 text-[#F47A9E]" />
                                <span className="font-mono-tech text-[11px]">
                                  {p.formatLabel[lang]}
                                </span>
                              </div>
                            )}

                            {p.badge && (
                              <span className="absolute top-3 right-3 rounded-full border border-[var(--accent-rose-border)] bg-[var(--bg-surface)]/92 px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent-rose-ink)] shadow-xs backdrop-blur-sm">
                                {p.badge[lang]}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-1 flex-col p-5">
                            <span className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--accent-blue)]">
                              {p.formatLabel[lang]}
                            </span>
                            <h4 className="mt-1 font-serif-display text-lg leading-snug font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)]">
                              {p.title[lang]}
                            </h4>
                            <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                              {p.summary[lang]}
                            </p>

                            <div className="mt-3.5 flex flex-wrap gap-1.5">
                              {stack.slice(0, 3).map((tech) => (
                                <span
                                  key={tech}
                                  className="font-mono-tech rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <div
                              className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="flex items-center gap-1.5">
                                {p.links.live && (
                                  <a
                                    href={p.links.live}
                                    target="_blank"
                                    rel="noreferrer"
                                    data-cursor={`${t.liveBtn} ↗`}
                                    className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--btn-rose-hover)]"
                                  >
                                    {t.liveBtn}
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                )}
                                {p.links.github && (
                                  <a
                                    href={p.links.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${t.codeBtn} — ${p.title[lang]}`}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
                                  >
                                    <Github className="h-3.5 w-3.5" />
                                  </a>
                                )}
                                {p.links.figma && (
                                  <a
                                    href={p.links.figma}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${t.figmaBtn} — ${p.title[lang]}`}
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)]"
                                  >
                                    <Figma className="h-3.5 w-3.5" />
                                  </a>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => onOpenProject(p, visibleProjectsList)}
                                className="group/det inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--btn-blue-bg)] hover:text-white"
                              >
                                <span>{t.detailsBtn}</span>
                                <ArrowUpRight className="h-3 w-3 transition-transform group-hover/det:translate-x-0.5 group-hover/det:-translate-y-0.5" />
                              </button>
                            </div>
                          </div>
                        </article>
                        </Reveal>
                      );
                    }

                    const ex = row.exercise;
                    return (
                      <Reveal
                        key={row.key}
                        direction={cardDir}
                        distance={44}
                        delayMs={Math.min((rowIdx % 3) * 65, 160)}
                        className="h-full"
                      >
                      <article
                        onPointerMove={handleCardSpotlight}
                        className="spotlight-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-blue-border)]"
                      >
                        {ex.image && (
                          <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface-soft)]">
                            <img
                              src={ex.image}
                              alt={ex.title[lang]}
                              loading="lazy"
                              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            />
                          </div>
                        )}
                        <div className="flex flex-1 flex-col p-5">
                          <span className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--accent-blue)]">
                            {t.categories.find((c) => c.id === 'exercises')?.title}
                          </span>
                          <h4 className="mt-1 font-serif-display text-lg leading-snug font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)]">
                            {ex.title[lang]}
                          </h4>
                          <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {ex.description[lang]}
                          </p>
                          <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                            {ex.live && (
                              <a
                                href={ex.live}
                                target="_blank"
                                rel="noreferrer"
                                data-cursor={`${t.liveBtn} ↗`}
                                className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--btn-rose-hover)]"
                              >
                                {t.liveBtn}
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            )}
                            <a
                              href={ex.github}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
                            >
                              <Github className="h-3.5 w-3.5" />
                              {t.codeBtn}
                            </a>
                          </div>
                        </div>
                      </article>
                      </Reveal>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.ul
                  key={`desktop-list-${activeCatalogFilter}-${showAllDesktop ? 'all' : 'short'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EXPO_OUT }}
                  onPointerLeave={() => setHoveredPreview(null)}
                  className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-strong)]"
                >
                {desktopRows.map((row) => {
                  if (row.kind === 'project') {
                    const p = row.project;
                    const stack = stackOf(p);
                    return (
                      <li
                        key={row.key}
                        onClick={() => onOpenProject(p, visibleProjectsList)}
                        onPointerMove={handleRowPointerMove}
                        onPointerEnter={(e) =>
                          handleRowPointerEnter(
                            e,
                            p.image,
                            p.title[lang],
                            p.presentation === 'mobile'
                          )
                        }
                        className="group relative grid cursor-pointer gap-3 py-4.5 transition-colors hover:bg-[var(--bg-surface)]/80 sm:px-3 lg:grid-cols-12 lg:items-center lg:gap-4"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] origin-center scale-y-0 bg-[var(--accent-rose)] transition-transform duration-200 group-hover:scale-y-100"
                        />

                        <div className="min-w-0 lg:col-span-5">
                          <h4 className="truncate font-serif-display text-lg font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)]">
                            {p.title[lang]}
                          </h4>
                          <p className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                            {p.formatLabel[lang]}
                          </p>
                        </div>

                        <div className="hidden flex-wrap gap-1.5 lg:col-span-4 lg:flex">
                          {stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-tech rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div
                          className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {p.links.live && (
                            <a
                              href={p.links.live}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--btn-rose-hover)]"
                            >
                              {t.liveBtn}
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                          {p.links.github && (
                            <a
                              href={p.links.github}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${t.codeBtn} — ${p.title[lang]}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
                            >
                              <Github className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {p.links.figma && (
                            <a
                              href={p.links.figma}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${t.figmaBtn} — ${p.title[lang]}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)]"
                            >
                              <Figma className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => onOpenProject(p, visibleProjectsList)}
                            className="group/det inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-blue-ink)] transition-colors hover:border-[var(--accent-blue)] hover:bg-[var(--btn-blue-bg)] hover:text-white"
                          >
                            <span>{t.detailsBtn}</span>
                            <ArrowUpRight className="h-3 w-3 transition-transform group-hover/det:translate-x-0.5 group-hover/det:-translate-y-0.5" />
                          </button>
                        </div>
                      </li>
                    );
                  }

                  const ex = row.exercise;
                  return (
                    <li
                      key={row.key}
                      onPointerMove={handleRowPointerMove}
                      onPointerEnter={(e) =>
                        handleRowPointerEnter(e, ex.image, ex.title[lang], false)
                      }
                      className="group relative grid gap-3 py-4.5 transition-colors hover:bg-[var(--bg-surface)]/80 sm:px-3 lg:grid-cols-12 lg:items-center lg:gap-4"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] origin-center scale-y-0 bg-[var(--accent-blue)] transition-transform duration-200 group-hover:scale-y-100"
                      />

                      <div className="min-w-0 lg:col-span-5">
                        <h4 className="truncate font-serif-display text-lg font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)]">
                          {ex.title[lang]}
                        </h4>
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                          {t.categories.find((c) => c.id === 'exercises')?.title}
                        </p>
                      </div>

                      <div className="hidden flex-wrap gap-1.5 lg:col-span-4 lg:flex">
                        {ex.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-tech rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2 py-0.5 text-[10px] text-[var(--ink-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end">
                        {ex.live && (
                          <a
                            href={ex.live}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-rose-bg)] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--btn-rose-hover)]"
                          >
                            {t.liveBtn}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        <a
                          href={ex.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${t.codeBtn} — ${ex.title[lang]}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </li>
                  );
                })}
                </motion.ul>
              )}
            </AnimatePresence>

            {canExpandDesktop && (
              <Reveal delayMs={40}>
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllDesktop((prev) => !prev)}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] active:scale-[0.98]"
                  >
                    <span>{showAllDesktop ? t.showLessBtn : t.showMoreBtn}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        showAllDesktop ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </div>

      {/* Floating Cursor Preview Thumbnail (desktop fine-pointer only, zero re-render movement) */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl transition-opacity duration-200 lg:block ${
          hoveredPreview ? 'opacity-100' : 'opacity-0'
        } ${hoveredPreview?.isMobile ? 'h-48 w-28 p-1' : 'aspect-[16/10] w-64 p-1'}`}
      >
        {hoveredPreview && (
          <img
            src={hoveredPreview.src}
            alt=""
            className={`h-full w-full rounded-lg ${
              hoveredPreview.isMobile ? 'bg-white object-contain' : 'object-cover object-top'
            }`}
          />
        )}
      </div>
    </section>
  );
}
