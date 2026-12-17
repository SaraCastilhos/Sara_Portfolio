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
      <div id="topo" className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
        {/* Modern left-aligned profile card: avoids centered memorial look on mobile & desktop */}
        <div className="rounded-3xl border border-[#DDE3EC] bg-[#FCFDFE] p-6 shadow-[0_14px_34px_-24px_rgba(24,34,48,0.16)] sm:p-9">
          <div className="grid items-center gap-7 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-8">
              {/* Mobile compact inline avatar + name row (left-aligned, modern) */}
              <div className="flex items-center gap-4 md:block">
                <img
                  src={PROFILE.photo}
                  alt={hero.photoAlt}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-[#C5D4E3] object-cover object-top md:hidden"
                />
                <div>
                  <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#365675] sm:text-xs">
                    {hero.role}
                  </p>
                  <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#182230] sm:text-4xl">
                    {hero.name}
                  </h1>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                <p>{about.bio1}</p>
                <p>{about.bio2}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projetos"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#B86472] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#9E505E]"
                >
                  {hero.primaryCta}
                  <ArrowDown className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C5D4E3] bg-[#EAF0F6] px-5 py-2.5 text-sm font-semibold text-[#2A4560] transition-colors hover:border-[#365675] hover:bg-[#DFE9F3]"
                >
                  <FileText className="h-4 w-4 text-[#365675]" />
                  {hero.resumeCta}
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E6ECF3] pt-4 text-sm text-[#475569]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#365675]"
                >
                  <Github className="h-4 w-4 text-[#365675]" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#365675]"
                >
                  <Linkedin className="h-4 w-4 text-[#365675]" />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#9E505E]"
                >
                  <Mail className="h-4 w-4 text-[#B86472]" />
                  {PROFILE.email}
                </a>
              </div>
            </div>

            {/* Desktop portrait on the right */}
            <div className="hidden justify-end md:col-span-4 md:flex">
              <div className="relative rounded-2xl border border-[#DDE3EC] bg-[#EEF2F6] p-2">
                <img
                  src={PROFILE.photo}
                  alt={hero.photoAlt}
                  className="h-64 w-56 rounded-xl object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Trajectory cards seamlessly below */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#DDE3EC] bg-[#FCFDFE] p-6">
              <div className="flex items-center justify-between gap-2 border-b border-[#C5D4E3] pb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#182230]">
                  <GraduationCap className="h-4 w-4 text-[#365675]" />
                  {about.educationTitle}
                </div>
                <span className="font-mono-tech text-xs font-medium text-[#365675]">
                  {about.educationPeriod}
                </span>
              </div>
              <h2 className="mt-3.5 text-base font-semibold text-[#182230]">
                {about.educationCourse}
              </h2>
              <p className="mt-1 text-sm text-[#475569]">{about.educationSchool}</p>
            </div>

            <div className="rounded-2xl border border-[#DDE3EC] bg-[#FCFDFE] p-6">
              <div className="flex items-center gap-2 border-b border-[#C5D4E3] pb-3 text-sm font-semibold text-[#182230]">
                <Globe className="h-4 w-4 text-[#365675]" />
                {about.languagesTitle}
              </div>
              <p className="mt-3.5 text-sm font-semibold text-[#182230]">{about.englishLabel}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span>{about.englishDetail}</span>
                <span>·</span>
                <a
                  href={PROFILE.efsetCert}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#9E505E] hover:underline"
                >
                  {about.englishCertLink}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="mt-4 border-t border-[#E6ECF3] pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  <Sparkles className="h-3.5 w-3.5 text-[#B86472]" />
                  {about.softSkillsTitle}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {about.softSkills.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#E8C5CB] bg-[#FAF0F2] px-2.5 py-0.5 text-xs font-medium text-[#8C414E]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="rounded-2xl border border-[#DDE3EC] bg-[#FCFDFE] p-6">
              <div className="flex items-center justify-between gap-2 border-b border-[#C5D4E3] pb-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#182230]">
                  <Briefcase className="h-4 w-4 text-[#B86472]" />
                  {about.experienceTitle}
                </div>
                <span className="font-mono-tech text-xs text-[#475569]">
                  {about.experiencePeriod}
                </span>
              </div>
              <h2 className="mt-3.5 text-base font-semibold text-[#182230]">
                {about.experienceRole}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-[#9E505E]">
                {about.experienceCompany}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-[#475569]">
                {about.experienceBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#365675]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#DDE3EC] bg-[#FCFDFE] p-6">
              <div className="flex items-center gap-2 border-b border-[#C5D4E3] pb-3 text-sm font-semibold text-[#182230]">
                <Award className="h-4 w-4 text-[#365675]" />
                {about.eventsTitle}
              </div>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                {about.events.map((ev) => (
                  <div
                    key={ev.name}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-3.5"
                  >
                    <div className="text-sm font-semibold text-[#182230]">{ev.name}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">{ev.detail}</p>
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
