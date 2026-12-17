import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  t: Translations['contact'];
}

export function ContactSection({ t }: ContactSectionProps) {
  const cards = [
    {
      title: t.emailCardTitle,
      action: t.emailCardAction,
      href: `mailto:${PROFILE.email}`,
      external: false,
      icon: Mail,
      tint: 'rose' as const,
    },
    {
      title: t.linkedinCardTitle,
      action: t.linkedinCardAction,
      href: PROFILE.linkedin,
      external: true,
      icon: Linkedin,
      tint: 'blue' as const,
    },
    {
      title: t.githubCardTitle,
      action: t.githubCardAction,
      href: PROFILE.github,
      external: true,
      icon: Github,
      tint: 'blue' as const,
    },
    {
      title: t.resumeCardTitle,
      action: t.resumeCardAction,
      href: PROFILE.resumePdf,
      external: true,
      icon: FileText,
      tint: 'rose' as const,
    },
  ];

  return (
    <footer
      id="contato"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-alt)] py-16 transition-colors duration-200 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div
            style={{ boxShadow: 'var(--card-shadow)' }}
            className="rounded-3xl border border-[var(--accent-blue-border)] bg-[var(--bg-surface)] p-7 sm:p-10"
          >
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-rose)]">
                {t.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
                {t.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                {t.subtitle}
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.title}
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noreferrer' : undefined}
                    className="card-lift group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] p-4 hover:border-[var(--accent-blue)] hover:bg-[var(--bg-surface)]"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:-translate-y-0.5 ${
                          card.tint === 'rose'
                            ? 'border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] text-[var(--accent-rose)]'
                            : 'border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] text-[var(--accent-blue)]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-blue)]" />
                    </div>
                    <div className="mt-4">
                      <div className="text-xs font-medium text-[var(--ink-muted)]">{card.title}</div>
                      <div className="mt-0.5 break-all text-sm font-semibold text-[var(--ink-primary)]">
                        {card.action}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
