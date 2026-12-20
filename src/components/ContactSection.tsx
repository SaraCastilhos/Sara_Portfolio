import { useRef, useState, type PointerEvent } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';
import { Magnetic } from './Magnetic';
import { MaskedHeading } from './MaskedHeading';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  t: Translations['contact'];
  backToTopLabel: string;
  onScrollToTop?: () => void;
}

const SPARKLES = [
  { x: -24, y: -18, color: '#F47A9E', size: 5 },
  { x: 26, y: -20, color: '#7FB8F2', size: 4.5 },
  { x: -30, y: 10, color: '#7FB8F2', size: 4 },
  { x: 30, y: 12, color: '#F47A9E', size: 5 },
  { x: 0, y: -26, color: '#FDE68A', size: 4 },
  { x: 14, y: 20, color: '#34D399', size: 4 },
];

export function ContactSection({ t, backToTopLabel, onScrollToTop }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [sparkKey, setSparkKey] = useState(0);
  const footerRef = useRef<HTMLElement>(null);
  const strokeTriggerRef = useRef<HTMLDivElement>(null);
  const isStrokeInView = useInView(strokeTriggerRef, { once: true, amount: 0.2 });

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    footerRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    footerRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setSparkKey((k) => k + 1);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setSparkKey((k) => k + 1);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleBackToTop = () => {
    if (onScrollToTop) {
      onScrollToTop();
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
      ref={footerRef}
      onPointerMove={handlePointerMove}
      className="contact-aura relative overflow-x-clip bg-[var(--bg-editorial-dark)] text-[#F2EFE9] transition-colors duration-200"
    >
      <div
        aria-hidden="true"
        className="editorial-grain pointer-events-none absolute inset-0 opacity-[0.04]"
      />
      <div
        aria-hidden="true"
        className="relative h-px w-full bg-gradient-to-r from-transparent via-[#F47A9E]/70 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-16 pb-10 sm:px-6 sm:pt-22 sm:pb-12 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <div ref={strokeTriggerRef} className="inline-block">
              <MaskedHeading className="font-serif-display text-[clamp(2.5rem,5.4vw,4rem)] leading-[1.02] font-normal tracking-[-0.03em] text-white">
                {t.heading}
              </MaskedHeading>
              <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                fill="none"
                preserveAspectRatio="none"
                className="mt-1 h-2.5 w-full max-w-[270px] text-[#F47A9E]"
              >
                <motion.path
                  d="M2 10.5C68 3.2 172 2.4 278 8.2"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={isStrokeInView ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0.4 }}
                  transition={{ duration: 0.95, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
            </div>

            <Reveal delayMs={60}>
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[#B2C2D8] text-pretty sm:text-base">
                {t.subtitle}
              </p>

              <div className="mt-8">
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#7FB8F2]">
                  {t.emailLabel}
                </span>
                <div className="mt-2.5 flex flex-wrap items-center gap-3.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="editorial-underline group inline-flex items-center gap-2 font-serif-display text-[15px] min-[430px]:text-lg text-white transition-colors hover:text-[#FDD8E4] sm:gap-2.5 sm:text-2xl"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#F47A9E] sm:h-5 sm:w-5" />
                    <span className="whitespace-nowrap">{PROFILE.email}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F47A9E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5" />
                  </a>

                  <div className="relative inline-flex">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-medium transition-all duration-150 active:scale-[0.97] ${
                        copied
                          ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                          : 'border-white/18 bg-white/6 text-[#D5E1F0] hover:border-[#F47A9E]/60 hover:text-white'
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={copied ? 'copied' : 'copy'}
                          initial={{ opacity: 0, scale: 0.75 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.75 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              {t.copiedEmail}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              {t.copyEmail}
                            </>
                          )}
                        </motion.span>
                      </AnimatePresence>
                    </button>

                    {/* Tactile geometric sparkle burst on email copy */}
                    {sparkKey > 0 && (
                      <span
                        key={sparkKey}
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                      >
                        {SPARKLES.map((s, idx) => (
                          <motion.span
                            key={idx}
                            initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                            animate={{ x: s.x, y: s.y, scale: 1, opacity: 0 }}
                            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                              width: s.size,
                              height: s.size,
                              backgroundColor: s.color,
                            }}
                            className="absolute block rounded-full"
                          />
                        ))}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={100} className="lg:col-span-5">
            <div className="divide-y divide-white/12 border-y border-white/12">
              {directoryLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4.5 transition-colors hover:bg-white/[0.04] sm:px-2"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          item.accent === 'rose'
                            ? 'border-[#F47A9E]/35 bg-[#F47A9E]/12 text-[#F8A8C0]'
                            : 'border-[#7FB8F2]/30 bg-[#7FB8F2]/12 text-[#A5CEF7]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#8EA2BE]">
                          {item.label}
                        </div>
                        <div className="text-sm font-semibold text-white transition-colors group-hover:text-[#A5CEF7]">
                          {item.value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8EA2BE] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F47A9E]" />
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="font-mono-tech text-[11px] tracking-[0.04em] text-[#8EA2BE]">
            {t.colophon}
          </p>

          <Magnetic strength={8}>
            <button
              type="button"
              onClick={handleBackToTop}
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/18 px-3.5 py-1.5 font-mono-tech text-xs text-[#CBD8EA] transition-colors hover:border-[#F47A9E]/60 hover:text-white active:scale-[0.98]"
            >
              {backToTopLabel}
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
