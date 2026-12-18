import { ArrowUp, ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  t: Translations['contact'];
  backToTopLabel: string;
}

export function ContactSection({ t, backToTopLabel }: ContactSectionProps) {
  const directoryLinks = [
    {
      label: t.linkedinLabel,
      value: '/in/sara-amabili-castilhos',
      href: PROFILE.linkedin,
      icon: Linkedin,
      accent: 'sky' as const,
    },
    {
      label: t.githubLabel,
      value: '@SaraCastilhos',
      href: PROFILE.github,
      icon: Github,
      accent: 'sky' as const,
    },
    {
      label: t.resumeLabel,
      value: t.resumeAction,
      href: PROFILE.resumePdf,
      icon: FileText,
      accent: 'rose' as const,
    },
  ];

  return (
    <footer
      id="contato"
      className="relative overflow-hidden bg-[var(--bg-editorial-dark)] text-[#EDF2FA] transition-colors duration-200"
    >
      {/* Subtle top coral-to-blue hairline */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#F080A2]/60 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 pt-16 pb-10 sm:px-6 sm:pt-24 sm:pb-12 lg:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
            {/* Left Editorial Invitation */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-medium tracking-widest uppercase text-[#F080A2]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F080A2]" />
                {t.eyebrow}
              </div>

              <h2 className="mt-4 font-serif-display text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                {t.heading}
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#B2C2D8] sm:text-base">
                {t.subtitle}
              </p>

              {/* Direct mailto editorial display link */}
              <div className="mt-8">
                <span className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#80BAF5]">
                  {t.emailLabel}
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group mt-2 inline-flex items-center gap-2.5 break-all font-serif-display text-xl text-white underline decoration-[#F080A2]/60 decoration-1 underline-offset-8 transition-colors hover:text-[#FAD0DE] hover:decoration-[#F080A2] sm:text-2xl"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#F080A2]" />
                  <span>{PROFILE.email}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#F080A2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Right Clean Directory Rows */}
            <div className="lg:col-span-5">
              <div className="divide-y divide-white/12 border-y border-white/12">
                {directoryLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-4 py-4.5 transition-colors hover:bg-white/[0.03] sm:px-2"
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                            item.accent === 'rose'
                              ? 'border-[#F080A2]/35 bg-[#F080A2]/12 text-[#F5A3BC]'
                              : 'border-[#80BAF5]/30 bg-[#80BAF5]/12 text-[#9CC7F6]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8EA2BE]">
                            {item.label}
                          </div>
                          <div className="text-sm font-semibold text-white transition-colors group-hover:text-[#9CC7F6]">
                            {item.value}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8EA2BE] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F080A2]" />
                    </a>
                  );
                })}
              </div>

              <p className="mt-4 font-mono-tech text-xs text-[#8EA2BE]">
                {t.availabilityNote}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bottom bar */}
        <div className="mt-14 flex justify-end border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono-tech text-xs text-[#CBD8EA] transition-all hover:border-[#F080A2]/60 hover:text-white"
          >
            {backToTopLabel}
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
