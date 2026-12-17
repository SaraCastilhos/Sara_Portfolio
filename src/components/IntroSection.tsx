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

interface IntroSectionProps {
  hero: Translations['hero'];
  about: Translations['about'];
}

export function IntroSection({ hero, about }: IntroSectionProps) {
  return (
    <section id="sobre" className="intro-editorial-bg relative overflow-hidden">
      <div id="topo" className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
        <div className="flex flex-col-reverse items-center justify-between gap-8 text-center md:flex-row md:items-center md:gap-12 md:text-left">
          <div className="flex-1">
            <h1 className="font-serif-display text-3xl font-medium leading-tight tracking-tight text-[#132238] sm:text-5xl">
              {hero.name}
            </h1>

            <p className="mt-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#1E4E8C] sm:text-sm">
              {hero.role}
            </p>

            <div className="mt-4 max-w-2xl space-y-3 text-sm leading-relaxed text-[#3E526A] sm:text-base">
              <p>{about.bio1}</p>
              <p>{about.bio2}</p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <a
                href="#projetos"
                className="inline-flex items-center gap-2 rounded-xl bg-[#1E4E8C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#173D6E]"
              >
                {hero.primaryCta}
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#B8D1EA] bg-white px-5 py-2.5 text-sm font-semibold text-[#1E4E8C] shadow-xs transition-colors hover:border-[#1E4E8C] hover:bg-[#E6F0FA]"
              >
                <FileText className="h-4 w-4 text-[#3B82C4]" />
                {hero.resumeCta}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#3E526A] md:justify-start">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#1E4E8C]"
              >
                <Github className="h-4 w-4 text-[#1E4E8C]" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#1E4E8C]"
              >
                <Linkedin className="h-4 w-4 text-[#1E4E8C]" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#1E4E8C]"
              >
                <Mail className="h-4 w-4 text-[#3B82C4]" />
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div className="shrink-0">
            <div className="relative rounded-3xl border border-[#C8D9EA] bg-white p-2 shadow-[0_22px_40px_-22px_rgba(19,34,56,0.26)]">
              <img
                src={PROFILE.photo}
                alt={hero.photoAlt}
                className="h-56 w-48 rounded-2xl object-cover object-top sm:h-72 sm:w-60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -bottom-2.5 -z-10 h-full w-full rounded-3xl border border-[#B8D1EA] bg-[#D5E5F5]"
              />
            </div>
          </div>
        </div>

        <div className="section-divider-blue my-12" />

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#C8D9EA] bg-white p-6 shadow-[0_12px_28px_-22px_rgba(19,34,56,0.2)]">
              <div className="flex items-center justify-between gap-2 border-b border-[#B8D1EA] pb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#132238]">
                  <GraduationCap className="h-4 w-4 text-[#1E4E8C]" />
                  {about.educationTitle}
                </div>
                <span className="font-mono-tech text-xs font-medium text-[#1E4E8C]">
                  {about.educationPeriod}
                </span>
              </div>
              <h2 className="mt-3.5 text-base font-semibold text-[#132238]">
                {about.educationCourse}
              </h2>
              <p className="mt-1 text-sm text-[#3E526A]">{about.educationSchool}</p>
            </div>

            <div className="rounded-2xl border border-[#C8D9EA] bg-white p-6 shadow-[0_12px_28px_-22px_rgba(19,34,56,0.2)]">
              <div className="flex items-center gap-2 border-b border-[#B8D1EA] pb-3 text-sm font-semibold text-[#132238]">
                <Globe className="h-4 w-4 text-[#1E4E8C]" />
                {about.languagesTitle}
              </div>
              <p className="mt-3.5 text-sm font-semibold text-[#132238]">{about.englishLabel}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#3E526A]">
                <span>{about.englishDetail}</span>
                <span>·</span>
                <a
                  href={PROFILE.efsetCert}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#1E4E8C] hover:underline"
                >
                  {about.englishCertLink}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-4 border-t border-[#E0EBF5] pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5F748D]">
                  <Sparkles className="h-3.5 w-3.5 text-[#3B82C4]" />
                  {about.softSkillsTitle}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {about.softSkills.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#B8D1EA] bg-[#E6F0FA] px-2.5 py-0.5 text-xs font-medium text-[#1E4E8C]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-2xl border border-[#C8D9EA] bg-white p-6 shadow-[0_12px_28px_-22px_rgba(19,34,56,0.2)]">
              <div className="flex items-center justify-between gap-2 border-b border-[#B8D1EA] pb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#132238]">
                  <Briefcase className="h-4 w-4 text-[#3B82C4]" />
                  {about.experienceTitle}
                </div>
                <span className="font-mono-tech text-xs text-[#3E526A]">
                  {about.experiencePeriod}
                </span>
              </div>
              <h2 className="mt-3.5 text-base font-semibold text-[#132238]">
                {about.experienceRole}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-[#1E4E8C]">
                {about.experienceCompany}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-[#3E526A]">
                {about.experienceBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82C4]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#C8D9EA] bg-white p-6 shadow-[0_12px_28px_-22px_rgba(19,34,56,0.2)]">
              <div className="flex items-center gap-2 border-b border-[#B8D1EA] pb-3 text-sm font-semibold text-[#132238]">
                <Award className="h-4 w-4 text-[#1E4E8C]" />
                {about.eventsTitle}
              </div>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                {about.events.map((ev) => (
                  <div
                    key={ev.name}
                    className="rounded-xl border border-[#DAE6F2] bg-[#F5F9FD] p-3.5"
                  >
                    <div className="text-sm font-semibold text-[#132238]">{ev.name}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#3E526A]">{ev.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
