import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';

interface HeroSectionProps {
  hero: Translations['hero'];
}

export function HeroSection({ hero }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0, scrollY: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let rafId = 0;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 640);
        setParallax((prev) => ({ ...prev, scrollY: y }));
      });
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!isFinePointer || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.bottom < 0) return;

      const normX = (event.clientX - rect.left) / rect.width - 0.5;
      const normY = (event.clientY - rect.top) / rect.height - 0.5;

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setParallax((prev) => ({ ...prev, x: normX, y: normY }));
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const frameShiftX = parallax.x * -14;
  const frameShiftY = parallax.y * -14 + parallax.scrollY * 0.045;
  const photoShiftX = parallax.x * 7;
  const photoShiftY = parallax.y * 7 - parallax.scrollY * 0.02;
  const badgeShiftX = parallax.x * 16;
  const badgeShiftY = parallax.y * 12 - parallax.scrollY * 0.055;

  return (
    <section
      id="topo"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--bg-canvas)] pt-10 pb-14 transition-colors duration-200 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle architectural grid backdrop */}
      <div aria-hidden="true" className="hero-editorial-grid pointer-events-none absolute inset-0 opacity-75" />

      {/* Quiet geometric drafting lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 hidden h-full w-px bg-[var(--border-subtle)]/45 lg:block"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <h1 className="font-serif-display text-[2.45rem] leading-[1.06] font-medium tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[3.35rem] lg:text-[3.75rem]">
              <span className="hero-mask block">
                <span className="hero-mask-inner" style={{ animationDelay: '60ms' }}>
                  {hero.headlineLine1}
                </span>
              </span>
              <span className="hero-mask mt-1 block">
                <span
                  className="hero-mask-inner italic text-[var(--accent-rose)]"
                  style={{ animationDelay: '160ms' }}
                >
                  {hero.headlineAccent}
                </span>
              </span>
            </h1>

            {/* Prominent name + role with editorial hairline */}
            <div
              className="animate-page-enter mt-7 flex items-start gap-4 border-l-2 border-[var(--accent-blue)] pl-4"
              style={{ animationDelay: '240ms' }}
            >
              <div>
                <p className="text-lg font-bold tracking-tight text-[var(--ink-primary)] sm:text-xl">
                  {hero.name}
                </p>
                <p className="mt-0.5 font-mono-tech text-xs text-[var(--accent-blue)] sm:text-[13px]">
                  {hero.role}
                </p>
              </div>
            </div>

            <p
              className="animate-page-enter mt-6 max-w-xl text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-base"
              style={{ animationDelay: '300ms' }}
            >
              {hero.intro}
            </p>

            {/* Primary & secondary CTAs */}
            <div
              className="animate-page-enter mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '360ms' }}
            >
              <a
                href="#projetos"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--btn-blue-bg)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--btn-blue-hover)] active:scale-[0.98]"
              >
                {hero.primaryCta}
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contato"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)] active:scale-[0.98]"
              >
                {hero.contactCta}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-semibold text-[var(--accent-blue)] underline-offset-4 transition-colors hover:text-[var(--accent-rose)] hover:underline"
              >
                <FileText className="h-4 w-4" />
                {hero.resumeCta}
              </a>
            </div>

            {/* Quiet direct links */}
            <div
              className="animate-page-enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-5 text-xs font-medium text-[var(--ink-muted)] sm:text-sm"
              style={{ animationDelay: '420ms' }}
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-blue)]"
              >
                <Github className="h-4 w-4 text-[var(--accent-blue)]" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-blue)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent-blue)]" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-rose)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent-rose)]" />
                {PROFILE.email}
              </a>
            </div>
          </div>

          {/* Right layered editorial portrait with subtle parallax */}
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[400px]">
            <div className="relative pb-8 pl-4 sm:pl-6">
              {/* Back offset architectural frame (moves opposite direction) */}
              <div
                aria-hidden="true"
                style={{
                  transform: `translate3d(${frameShiftX}px, ${frameShiftY}px, 0)`,
                }}
                className="pointer-events-none absolute top-4 right-0 bottom-4 left-9 rounded-[1.75rem] border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)]/40 transition-transform duration-300 ease-out"
              >
                {/* Drafting corner crosshair marks */}
                <span className="absolute -top-2 -right-2 h-4 w-4 border-t-2 border-r-2 border-[var(--accent-rose)]" />
                <span className="absolute -bottom-2 -left-2 h-4 w-4 border-b-2 border-l-2 border-[var(--accent-blue)]" />
              </div>

              {/* Main portrait frame */}
              <div
                style={{
                  transform: `translate3d(${photoShiftX}px, ${photoShiftY}px, 0)`,
                  boxShadow: 'var(--card-shadow)',
                }}
                className="relative z-10 overflow-hidden rounded-[1.5rem] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 transition-transform duration-300 ease-out"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem] bg-[var(--bg-alt)]">
                  <img
                    src={PROFILE.photo}
                    alt={hero.photoAlt}
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Subtle editorial bottom vignette for legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F1D33]/25 to-transparent"
                  />
                </div>
              </div>

              {/* Overlapping editorial availability note */}
              <div
                style={{
                  transform: `translate3d(${badgeShiftX}px, ${badgeShiftY}px, 0)`,
                  boxShadow: 'var(--card-shadow)',
                }}
                className="relative z-20 -mt-10 mr-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-4 py-3.5 backdrop-blur-md transition-transform duration-300 ease-out sm:-ml-4"
              >
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-rose)] opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent-rose)]" />
                  </span>
                  <span className="text-xs font-bold tracking-tight text-[var(--ink-primary)]">
                    {hero.photoCaptionTitle}
                  </span>
                </div>
                <p className="mt-1 font-mono-tech text-[11px] leading-snug text-[var(--ink-muted)]">
                  {hero.photoCaptionDetail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
