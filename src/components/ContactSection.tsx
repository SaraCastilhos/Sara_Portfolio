import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';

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
      tint: 'light' as const,
    },
    {
      title: t.linkedinCardTitle,
      action: t.linkedinCardAction,
      href: PROFILE.linkedin,
      external: true,
      icon: Linkedin,
      tint: 'sky' as const,
    },
    {
      title: t.githubCardTitle,
      action: t.githubCardAction,
      href: PROFILE.github,
      external: true,
      icon: Github,
      tint: 'light' as const,
    },
    {
      title: t.resumeCardTitle,
      action: t.resumeCardAction,
      href: PROFILE.resumePdf,
      external: true,
      icon: FileText,
      tint: 'sky' as const,
    },
  ];

  return (
    <footer id="contato" className="border-t border-[#C8D9EA] bg-[#EBF2F9] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#2D5E9E] bg-gradient-to-br from-[#1E4E8C] via-[#1B457C] to-[#153663] p-7 text-white shadow-[0_22px_46px_-22px_rgba(21,54,99,0.5)] sm:p-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[#6CB0F0]/22 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#3B82C4]/22 blur-3xl"
          />

          <div className="relative max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#A8D1F8]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 font-serif-display text-2xl font-medium tracking-tight text-white sm:text-4xl">
              {t.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D6E6F7] sm:text-base">{t.subtitle}</p>
          </div>

          <div className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.title}
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noreferrer' : undefined}
                  className="card-lift group flex flex-col justify-between rounded-2xl border border-white/18 bg-white/10 p-4 backdrop-blur-xs transition-colors hover:border-[#A8D1F8]/65 hover:bg-white/16"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                        card.tint === 'light'
                          ? 'border-[#A8D1F8]/40 bg-[#A8D1F8]/18 text-[#E0F0FF]'
                          : 'border-white/25 bg-white/14 text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#A8D1F8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>
                  <div className="mt-4">
                    <div className="text-xs font-medium text-[#C2DBF5]">{card.title}</div>
                    <div className="mt-0.5 break-all text-sm font-semibold text-white">
                      {card.action}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
