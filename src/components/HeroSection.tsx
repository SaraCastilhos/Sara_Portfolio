import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';
import { KineticField } from './KineticField';
import { Magnetic } from './Magnetic';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  hero: Translations['hero'];
  theme: 'light' | 'dark';
  onScrollToSection?: (sectionId: string) => void;
}

export function HeroSection({
  hero,
  theme,
  onScrollToSection,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const nameLine1Ref = useRef<HTMLSpanElement>(null);
  const nameLine2Ref = useRef<HTMLSpanElement>(null);
  const backingCoralRef = useRef<HTMLDivElement>(null);
  const backingNavyRef = useRef<HTMLDivElement>(null);
  const portraitTiltRef = useRef<HTMLDivElement>(null);

  // Subtle GPU-only 3D tilt + opposite-layer parallax + scroll-scrubbed name split
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        if (nameLine1Ref.current) {
          gsap.to(nameLine1Ref.current, {
            x: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.4,
            },
          });
        }
        if (nameLine2Ref.current) {
          gsap.to(nameLine2Ref.current, {
            x: 26,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.4,
            },
          });
        }
      });

      // Mouse-only depth shift + 3D perspective tilt on portrait (zero React re-renders)
      if (isFinePointer && backingCoralRef.current && backingNavyRef.current && portraitTiltRef.current) {
        gsap.set(portraitTiltRef.current, { transformPerspective: 900, transformStyle: 'preserve-3d' });

        const coralX = gsap.quickTo(backingCoralRef.current, 'x', { duration: 0.65, ease: 'power3.out' });
        const coralY = gsap.quickTo(backingCoralRef.current, 'y', { duration: 0.65, ease: 'power3.out' });
        const coralR = gsap.quickTo(backingCoralRef.current, 'rotation', { duration: 0.75, ease: 'power3.out' });
        const navyX = gsap.quickTo(backingNavyRef.current, 'x', { duration: 0.8, ease: 'power3.out' });
        const navyY = gsap.quickTo(backingNavyRef.current, 'y', { duration: 0.8, ease: 'power3.out' });
        const tiltRX = gsap.quickTo(portraitTiltRef.current, 'rotationX', { duration: 0.55, ease: 'power3.out' });
        const tiltRY = gsap.quickTo(portraitTiltRef.current, 'rotationY', { duration: 0.55, ease: 'power3.out' });

        const onPointerMove = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse') return;
          const rect = section.getBoundingClientRect();
          const nx = (event.clientX - rect.left) / rect.width - 0.5;
          const ny = (event.clientY - rect.top) / rect.height - 0.5;
          coralX(nx * -16);
          coralY(ny * -14);
          coralR(nx * -2.2);
          navyX(nx * 16);
          navyY(ny * 12);
          tiltRY(nx * 10);
          tiltRX(ny * -9);
        };

        const onPointerLeave = () => {
          coralX(0);
          coralY(0);
          coralR(0);
          navyX(0);
          navyY(0);
          tiltRY(0);
          tiltRX(0);
        };

        section.addEventListener('pointermove', onPointerMove, { passive: true });
        section.addEventListener('pointerleave', onPointerLeave, { passive: true });

        return () => {
          section.removeEventListener('pointermove', onPointerMove);
          section.removeEventListener('pointerleave', onPointerLeave);
        };
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!onScrollToSection) return;
    e.preventDefault();
    onScrollToSection(id);
  };

  return (
    <section
      id="topo"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[var(--bg-canvas)] transition-colors duration-200"
    >
      {/* Interactive Kinetic Field Canvas Backdrop (Hero only) */}
      <KineticField theme={theme} />

      {/* Main Hero Canvas */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16 sm:pb-18 lg:px-8 lg:pt-20 lg:pb-22">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left Typographic Column */}
          <div className="md:col-span-7 lg:col-span-8">
            <div
              className="hero-from-left inline-flex items-center gap-2 font-mono-tech text-xs font-medium tracking-[0.04em] text-[var(--ink-secondary)]"
              style={{ animationDelay: '30ms' }}
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent-rose)]" />
              <span>{hero.role}</span>
            </div>

            <h1 className="mt-5 font-serif-display text-[clamp(3rem,6.8vw,5.6rem)] leading-[0.95] font-normal tracking-[-0.038em] text-[var(--ink-primary)] text-balance">
              <span ref={nameLine1Ref} className="block will-change-transform">
                <span className="hero-clip">
                  <span className="hero-clip-line" style={{ animationDelay: '70ms' }}>
                    {hero.nameFirstLine}
                  </span>
                </span>
              </span>{' '}
              <span ref={nameLine2Ref} className="block will-change-transform">
                <span className="hero-clip mt-1">
                  <span
                    className="hero-clip-line relative inline-block font-light italic text-[var(--accent-rose)]"
                    style={{ animationDelay: '160ms' }}
                  >
                    {hero.nameSecondLine}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 260 18"
                      fill="none"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full sm:-bottom-1.5 sm:h-4"
                    >
                      <path
                        d="M3 13.5C58 5.2 146 2.8 257 9.8"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        className="signature-stroke opacity-85"
                      />
                    </svg>
                  </span>
                </span>
              </span>
            </h1>

            <p
              className="hero-from-left mt-6 max-w-[46ch] text-base leading-[1.65] text-[var(--ink-secondary)] text-pretty sm:text-[18px]"
              style={{ animationDelay: '240ms' }}
            >
              {hero.intro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="hero-from-left mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '320ms' }}
            >
              <Magnetic strength={10}>
                <a
                  href="#projetos"
                  onClick={(e) => handleAnchor(e, 'projetos')}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--btn-blue-bg)] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--btn-blue-hover)] active:scale-[0.98]"
                >
                  {hero.primaryCta}
                  <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>

              <Magnetic strength={8}>
                <a
                  href="#contato"
                  onClick={(e) => handleAnchor(e, 'contato')}
                  className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)] active:scale-[0.98]"
                >
                  {hero.contactCta}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>

              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noreferrer"
                data-cursor="PDF ↗"
                className="editorial-underline inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[var(--accent-blue)] transition-colors hover:text-[var(--accent-rose)]"
              >
                <FileText className="h-4 w-4" />
                {hero.resumeCta}
              </a>
            </div>

            {/* Direct links */}
            <div
              className="hero-fade-rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-5 text-xs font-medium text-[var(--ink-muted)] sm:text-sm"
              style={{ animationDelay: '410ms' }}
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-blue)]"
              >
                <Github className="h-4 w-4 text-[var(--accent-blue)]" />
                <span className="editorial-underline">GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-blue)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent-blue)]" />
                <span className="editorial-underline">LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-rose)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent-rose)]" />
                <span className="editorial-underline">{PROFILE.email}</span>
              </a>
            </div>
          </div>

          {/* Right Sculpted Geometric Color-Block Portrait with 3D Tilt (enters from right) */}
          <div
            className="hero-from-right relative mx-auto w-full max-w-[245px] sm:max-w-[260px] md:col-span-5 md:mr-0 md:ml-auto md:max-w-[245px] lg:col-span-4 lg:max-w-[275px]"
            style={{ animationDelay: '180ms' }}
          >
            <div className="relative pt-3 pr-3 pb-1 pl-2">
              {/* Soft coral offset geometric backing plane */}
              <div
                ref={backingCoralRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 bottom-20 left-7 rounded-2xl bg-[var(--accent-rose)]/75 will-change-transform dark:bg-[var(--accent-rose)]/35"
              />
              {/* Soft blueprint-navy drafting border plane */}
              <div
                ref={backingNavyRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-6 right-5 bottom-14 left-0 rounded-2xl border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)]/35 will-change-transform"
              />

              {/* Main Portrait with 3D tilt */}
              <figure className="relative z-10 m-0">
                <div ref={portraitTiltRef} className="will-change-transform">
                  <div
                    style={{ boxShadow: 'var(--card-shadow-hover)' }}
                    className="hero-portrait-aperture overflow-hidden rounded-[14px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1.5"
                  >
                    <div className="aspect-[4/5] overflow-hidden rounded-[9px] bg-[var(--bg-alt)]">
                      <img
                        src={PROFILE.photo}
                        alt={hero.photoAlt}
                        className="hero-portrait-zoom h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                {/* Integrated status strip cleanly below portrait (zero face overlap) */}
                <figcaption
                  className="hero-fade-rise mt-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 shadow-xs"
                  style={{ animationDelay: '360ms' }}
                >
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-rose)] opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-rose)]" />
                    </span>
                    <span className="text-[11px] font-semibold tracking-tight text-[var(--ink-primary)]">
                      {hero.photoCaptionTitle}
                    </span>
                  </div>
                  <p className="mt-0.5 pl-4 font-mono-tech text-[10px] whitespace-nowrap text-[var(--ink-muted)]">
                    {hero.photoCaptionDetail}
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
