import {
  ArrowDown,
  Award,
  Briefcase,
  ExternalLink,
  FileText,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';
import { Reveal } from './Reveal';

interface IntroSectionProps {
  hero: Translations['hero'];
  about: Translations['about'];
}

export function IntroSection({ hero, about }: IntroSectionProps) {
  return (
    <section id="sobre" className="intro-editorial-bg relative overflow-hidden">
      <span
        aria-hidden="true"
        className="animate-ambient-a pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[var(--accent-rose)]/10 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="animate-ambient-b pointer-events-none absolute top-12 -right-24 h-96 w-96 rounded-full bg-[var(--accent-blue)]/11 blur-3xl"
      />
      <div id="topo" className="relative mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="animate-page-enter rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 sm:p-9"
        >
          <div className="grid items-center gap-7 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-8">
              <div className="flex items-center gap-4 md:block">
                <img
                  src={PROFILE.photo}
                  alt={hero.photoAlt}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-[var(--accent-blue-border)] object-cover object-top md:hidden"
                />
                <div>
                  <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-blue)] sm:text-xs">
                    {hero.role}
                  </p>
                  <h1 className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                    {hero.name}
                  </h1>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                <p>{about.bio1}</p>
                <p>{about.bio2}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projetos"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[var(--btn-rose-bg)] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--btn-rose-hover)] active:scale-[0.98]"
                >
                  {hero.primaryCta}
                  <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>

                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-blue-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-blue)] active:scale-[0.98]"
                >
                  <FileText className="h-4 w-4 text-[var(--accent-blue)]" />
                  {hero.resumeCta}
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--ink-secondary)]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--accent-blue)]"
                >
                  <Github className="h-4 w-4 text-[var(--accent-blue)]" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--accent-blue)]"
                >
                  <Linkedin className="h-4 w-4 text-[var(--accent-blue)]" />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[var(--accent-rose)]"
                >
                  <Mail className="h-4 w-4 text-[var(--accent-rose)]" />
                  {PROFILE.email}
                </a>
              </div>
            </div>

            <div className="hidden justify-end md:col-span-4 md:flex">
              <div className="group relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] p-2 transition-colors duration-300 hover:border-[var(--accent-blue-border)]">
                <img
                  src={PROFILE.photo}
                  alt={hero.photoAlt}
                  className="h-64 w-56 rounded-xl object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <Reveal delayMs={60} className="h-full">
            <div className="card-lift h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--accent-blue-border)] pb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                  <GraduationCap className="h-4 w-4 text-[var(--accent-blue)]" />
                  {about.educationTitle}
                </div>
                <span className="font-mono-tech text-xs font-medium text-[var(--accent-blue)]">
                  {about.educationPeriod}
                </span>
              </div>
              <h2 className="mt-3.5 text-base font-semibold text-[var(--ink-primary)]">
                {about.educationCourse}
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">{about.educationSchool}</p>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="h-full">
            <div className="card-lift h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--accent-blue-border)] pb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink-primary)]">
                  <Briefcase className="h-4 w-4 text-[var(--accent-rose)]" />
                  {about.experienceTitle}
                </div>
                <span className="font-mono-tech text-xs text-[var(--ink-secondary)]">
                  {about.experiencePeriod}
                </span>
              </div>
              <h2 className="mt-3.5 text-base font-semibold text-[var(--ink-primary)]">
                {about.experienceRole}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-[var(--accent-rose)]">
                {about.experienceCompany}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-[var(--ink-secondary)]">
                {about.experienceBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-blue)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={140} className="h-full">
            <div className="card-lift h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
              <div className="flex items-center gap-2 border-b border-[var(--accent-blue-border)] pb-3 text-sm font-semibold text-[var(--ink-primary)]">
                <Globe className="h-4 w-4 text-[var(--accent-blue)]" />
                {about.languagesTitle}
              </div>
              <p className="mt-3.5 text-sm font-semibold text-[var(--ink-primary)]">{about.englishLabel}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--ink-secondary)]">
                <span>{about.englishDetail}</span>
                <span>·</span>
                <a
                  href={PROFILE.efsetCert}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-rose)] hover:underline"
                >
                  {about.englishCertLink}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-rose)]" />
                  {about.softSkillsTitle}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {about.softSkills.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-rose-ink)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delayMs={160} className="mt-5">
          <div className="card-lift rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <div className="flex items-center gap-2 border-b border-[var(--accent-blue-border)] pb-3 text-sm font-semibold text-[var(--ink-primary)]">
              <Award className="h-4 w-4 text-[var(--accent-blue)]" />
              {about.eventsTitle}
            </div>
            <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {about.events.map((ev) => (
                <div
                  key={ev.name}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] p-3.5 transition-colors hover:border-[var(--accent-blue-border)]"
                >
                  <div>
                    <div className="text-sm font-semibold text-[var(--ink-primary)]">{ev.name}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">{ev.detail}</p>
                  </div>
                  {ev.certUrl && (
                    <div className="mt-2.5 border-t border-[var(--border-subtle)]/60 pt-2">
                      <a
                        href={ev.certUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-rose)] hover:underline"
                      >
                        {about.eventCertLink}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
