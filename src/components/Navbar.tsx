import { useState } from 'react';
import { FileText, Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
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

  const navLinks = [
    { id: 'sobre', label: t.about },
    { id: 'projetos', label: t.projects },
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

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-navbar)] backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`nav-link-underline cursor-pointer text-sm font-medium transition-colors ${
                  isActive
                    ? 'is-active text-[var(--accent-blue)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--accent-blue)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-transform active:scale-95"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--accent-blue)] active:scale-95"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <div
            className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('pt')}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-all duration-200 ${
                lang === 'pt'
                  ? 'bg-[var(--btn-blue-bg)] text-white shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-all duration-200 ${
                lang === 'en'
                  ? 'bg-[var(--btn-blue-bg)] text-white shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--accent-blue)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-blue)] hover:bg-[var(--accent-blue-tint)] hover:text-[var(--accent-blue)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-rose-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-rose)] active:scale-[0.98]"
          >
            <FileText className="h-3.5 w-3.5" />
            {t.resume}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] active:scale-95"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <div
            className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('pt')}
              className={`cursor-pointer rounded-full px-2 py-0.5 transition-colors ${
                lang === 'pt' ? 'bg-[var(--btn-blue-bg)] text-white' : 'text-[var(--ink-muted)]'
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`cursor-pointer rounded-full px-2 py-0.5 transition-colors ${
                lang === 'en' ? 'bg-[var(--btn-blue-bg)] text-white' : 'text-[var(--ink-muted)]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="animate-page-enter border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="cursor-pointer rounded-lg px-2 py-1.5 text-left text-sm font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-alt)]"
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-rose-ink)]"
            >
              <FileText className="h-3.5 w-3.5" />
              {t.resume}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
