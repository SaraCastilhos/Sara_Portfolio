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
      tint: 'terracotta' as const,
    },
    {
      title: t.linkedinCardTitle,
      action: t.linkedinCardAction,
      href: PROFILE.linkedin,
      external: true,
      icon: Linkedin,
      tint: 'slate' as const,
    },
    {
      title: t.githubCardTitle,
      action: t.githubCardAction,
      href: PROFILE.github,
      external: true,
      icon: Github,
      tint: 'slate' as const,
    },
    {
      title: t.resumeCardTitle,
      action: t.resumeCardAction,
      href: PROFILE.resumePdf,
      external: true,
      icon: FileText,
      tint: 'terracotta' as const,
    },
  ];

  return (
    <footer id="contato" className="border-t border-[#DDE3EC] bg-[#EEF2F6] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#C5D4E3] bg-[#FCFDFE] p-7 shadow-[0_14px_34px_-24px_rgba(24,34,48,0.16)] sm:p-10">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#B86472]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#182230] sm:text-3xl">
              {t.heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">{t.subtitle}</p>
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
                  className="card-lift group flex flex-col justify-between rounded-2xl border border-[#DDE3EC] bg-[#F7F8FA] p-4 transition-colors hover:border-[#365675] hover:bg-[#FCFDFE]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                        card.tint === 'terracotta'
                          ? 'border-[#E8C5CB] bg-[#FAF0F2] text-[#9E505E]'
                          : 'border-[#C5D4E3] bg-[#EAF0F6] text-[#365675]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#365675]" />
                  </div>
                  <div className="mt-4">
                    <div className="text-xs font-medium text-[#64748B]">{card.title}</div>
                    <div className="mt-0.5 break-all text-sm font-semibold text-[#182230]">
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
