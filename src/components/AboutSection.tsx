import { useState } from 'react';
import { Award, Briefcase, ExternalLink, Globe, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  about: Translations['about'];
}

type EventFilter = 'all' | 'hackathon' | 'event';

export function AboutSection({ about }: AboutSectionProps) {
  const [eventFilter, setEventFilter] = useState<EventFilter>('all');

  const filteredEvents =
    eventFilter === 'all'
      ? about.events
      : about.events.filter((ev) => ev.kind === eventFilter);

  const eventTabs: { id: EventFilter; label: string }[] = [
    { id: 'all', label: about.eventFilterAll },
    { id: 'hackathon', label: about.eventFilterHackathon },
    { id: 'event', label: about.eventFilterCommunity },
  ];

  return (
    <section
      id="sobre"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 transition-colors duration-200 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Sticky Editorial Split: Left title stays anchored while right narrative scrolls */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
                {about.eyebrow}
              </p>
              <h2 className="mt-2.5 font-serif-display text-3xl leading-[1.12] font-medium tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.65rem]">
                {about.heading}
              </h2>
              <p className="mt-4 font-serif-display text-lg leading-relaxed italic text-[var(--ink-secondary)]">
                {about.lead}
              </p>

              <div className="reveal-hairline mt-7 h-px w-20 bg-[var(--accent-rose)]" />
            </Reveal>
          </div>

          {/* Right Narrative Column */}
          <div className="space-y-12 lg:col-span-7">
            {/* Personal Story */}
            <Reveal delayMs={60}>
              <div className="space-y-4 text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-base sm:leading-[1.78]">
                <p className="text-[var(--ink-primary)]">{about.bio1}</p>
                <p>{about.bio2}</p>
              </div>
            </Reveal>

            {/* Narrative Pillars (replaces conventional soft-skills checklist) */}
            <Reveal delayMs={100}>
              <div>
                <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-rose)]">
                  {about.pillarsTitle}
                </h3>
                <div className="mt-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {about.pillars.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                    >
                      <div className="flex items-baseline gap-3 sm:col-span-5">
                        <span className="font-serif-display text-base italic text-[var(--accent-rose)]">
                          {pillar.index}
                        </span>
                        <h4 className="text-base font-semibold text-[var(--ink-primary)]">
                          {pillar.title}
                        </h4>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--ink-secondary)] sm:col-span-7">
                        {pillar.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Education & Professional Experience — clean side-by-side editorial blocks (no timeline) */}
            <Reveal delayMs={130}>
              <div>
                <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-blue)]">
                  {about.journeyTitle}
                </h3>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {/* Education */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-blue)] bg-[var(--bg-surface)] p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-blue)]">
                          <GraduationCap className="h-4 w-4 shrink-0" />
                          {about.educationTitle}
                        </span>
                        <span className="whitespace-nowrap font-mono-tech text-[11px] text-[var(--ink-muted)]">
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
                  </div>

                  {/* Work Experience */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-rose)] bg-[var(--bg-surface)] p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-rose)]">
                          <Briefcase className="h-4 w-4 shrink-0" />
                          {about.experienceTitle}
                        </span>
                        <span className="whitespace-nowrap font-mono-tech text-[11px] text-[var(--ink-muted)]">
                          {about.experiencePeriod}
                        </span>
                      </div>
                      <h4 className="mt-4 font-serif-display text-lg leading-snug font-medium text-[var(--ink-primary)]">
                        {about.experienceRole}
                      </h4>
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-rose)]">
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
                </div>

                {/* Languages — horizontal editorial strip sitting naturally under Education & Experience */}
                <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-blue)]">
                      <Globe className="h-3.5 w-3.5" />
                      {about.languagesTitle}
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                      {about.englishLabel}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-secondary)] sm:text-right">
                    <span>{about.englishDetail}</span>
                    <span>·</span>
                    <a
                      href={PROFILE.efsetCert}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--accent-rose)] underline-offset-4 hover:underline"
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

        {/* Hackathons & Community Events Editorial Band */}
        <Reveal delayMs={100}>
          <div className="mt-16 border-t border-[var(--border-strong)] pt-12 sm:mt-20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent-rose)]">
                  <Award className="h-4 w-4" />
                  {about.eventsTitle}
                </div>
                <p className="mt-2 text-sm text-[var(--ink-secondary)]">{about.eventsSubtitle}</p>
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
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? 'border-[var(--btn-blue-bg)] bg-[var(--btn-blue-bg)] text-white'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-blue-border)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={eventFilter}
              className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredEvents.map((ev, idx) => {
                const isHackathon = ev.kind === 'hackathon';
                return (
                  <div
                    key={ev.name}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className="animate-card-stagger flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors hover:border-[var(--accent-blue-border)]"
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider ${
                          isHackathon
                            ? 'border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] text-[var(--accent-rose-ink)]'
                            : 'border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] text-[var(--accent-blue-ink)]'
                        }`}
                      >
                        {isHackathon ? about.eventBadgeHackathon : about.eventBadgeCommunity}
                      </span>
                      <h4 className="mt-3 text-base font-semibold text-[var(--ink-primary)]">
                        {ev.name}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13px]">
                        {ev.detail}
                      </p>
                    </div>

                    {ev.certUrl && (
                      <div className="mt-4 border-t border-[var(--border-subtle)]/70 pt-3">
                        <a
                          href={ev.certUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-rose)] underline-offset-4 hover:underline"
                        >
                          {about.eventCertLink}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
