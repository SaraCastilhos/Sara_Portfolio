import { useEffect, useState } from 'react';
import { FileText, Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { Language } from '../types';

interface NavbarProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeSection: string;
  t: Translations['nav'];
  onNavigateHome: (sectionId?: string) => void;
}

const SNAPPY_SPRING = { type: 'spring' as const, stiffness: 500, damping: 36, mass: 0.8 };
const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function Navbar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  activeSection,
  t,
  onNavigateHome,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Zero re-render scroll progress hairline
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Only flips boolean on threshold crossing (not per frame)
  useEffect(() => {
    const check = () => {
      const next = window.scrollY > 36;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  const navLinks = [
    { id: 'projetos', label: t.projects },
    { id: 'sobre', label: t.about },
    { id: 'habilidades', label: t.skills },
    { id: 'contato', label: t.contact },
  ];

  const handleLinkClick = (sectionId?: string) => {
    setMenuOpen(false);
    onNavigateHome(sectionId);
  };

  const themeLabel =
    theme === 'dark'
      ? lang === 'pt'
        ? 'Ativar modo claro'
        : 'Switch to light mode'
      : lang === 'pt'
        ? 'Ativar modo escuro'
        : 'Switch to dark mode';

  const renderLangToggle = (layoutGroup: string | null, compact = false) => (
    <div
      className="relative inline-flex shrink-0 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-[11px] font-semibold"
      role="group"
      aria-label="Language switcher"
    >
      {(['pt', 'en'] as const).map((code) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={isActive}
            onClick={() => onToggleLang(code)}
            className={`relative cursor-pointer rounded-full ${
              compact ? 'px-2 py-0.5' : 'px-2.5 py-1'
            } uppercase tracking-[0.06em] transition-colors duration-150 ${
              layoutGroup
                ? isActive
                  ? 'text-white'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                : isActive
                  ? 'bg-[var(--btn-blue-bg)] text-white'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {layoutGroup && isActive && (
              <motion.span
                layoutId={layoutGroup}
                transition={SNAPPY_SPRING}
                className="absolute inset-0 rounded-full bg-[var(--btn-blue-bg)]"
              />
            )}
            <span className="relative z-10">{code}</span>
          </button>
        );
      })}
    </div>
  );

  const renderThemeIcon = () => (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={theme}
        initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
        transition={{ duration: 0.16, ease: EXPO_OUT }}
        className="flex items-center justify-center"
      >
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </motion.span>
    </AnimatePresence>
  );

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-rose)] will-change-transform"
      />

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ease-out ${
          isScrolled ? 'md:px-4 md:pt-3' : ''
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-2.5 px-4 transition-all duration-300 ease-out sm:px-6 lg:gap-4 ${
            isScrolled
              ? 'max-w-5xl border-b border-[var(--border-subtle)] bg-[var(--bg-navbar)] py-2.5 backdrop-blur-md md:rounded-full md:border md:border-[var(--border-strong)] md:px-5 md:py-2 md:shadow-[0_14px_38px_-18px_rgba(14,28,51,0.28)]'
              : 'max-w-6xl border-b border-[var(--border-subtle)] bg-[var(--bg-navbar)] py-3.5 backdrop-blur-md lg:px-8'
          }`}
        >
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-transform duration-100 active:scale-95 md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('topo')}
              className="group inline-flex shrink-0 cursor-pointer items-baseline gap-0.5 whitespace-nowrap text-left"
            >
              <span className="font-serif-display text-lg font-medium tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue)] sm:text-xl">
                Sara Castilhos
              </span>
              <span className="font-serif-display text-xl font-semibold text-[var(--accent-rose)]">
                .
              </span>
            </button>
          </div>

          <nav className="hidden items-center gap-1 md:flex lg:gap-1.5" aria-label="Primary">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors lg:px-3.5 lg:text-sm ${
                    isActive
                      ? 'text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SNAPPY_SPRING}
                      className="absolute inset-0 rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-1.5 md:flex lg:gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--accent-blue-border)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--accent-blue)] active:scale-95"
            >
              {renderThemeIcon()}
            </button>

            {renderLangToggle('lang-pill-desktop')}

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--accent-blue-border)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--accent-blue)]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--accent-blue-border)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--accent-blue)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-rose-ink)] transition-colors duration-150 hover:border-[var(--accent-rose)] active:scale-[0.98]"
            >
              <FileText className="h-3.5 w-3.5" />
              {t.resume}
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] active:scale-95"
            >
              {renderThemeIcon()}
            </button>

            {renderLangToggle(null, true)}
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EXPO_OUT }}
              className="absolute top-full right-0 left-0 border-b border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-4 shadow-xl md:hidden"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {navLinks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'bg-[var(--accent-blue-tint)] text-[var(--accent-blue-ink)]'
                        : 'text-[var(--ink-primary)] hover:bg-[var(--bg-alt)]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
                <a
                  href={PROFILE.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-rose-ink)]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {t.resume} (PDF)
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
