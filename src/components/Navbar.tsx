import { useState } from 'react';
import { FileText, Github, Linkedin, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/projects';
import type { Translations } from '../i18n/translations';
import type { Language } from '../types';

interface NavbarProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  t: Translations['nav'];
  onNavigateHome: (sectionId?: string) => void;
}

export function Navbar({ lang, onToggleLang, t, onNavigateHome }: NavbarProps) {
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

  return (
    <header className="sticky top-0 z-40 border-b border-[#C8D9EA] bg-[#EBF2F9]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="cursor-pointer text-sm font-medium text-[#3E526A] transition-colors hover:text-[#1E4E8C]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8D9EA] bg-white text-[#132238]"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <div
            className="inline-flex items-center rounded-full border border-[#C8D9EA] bg-white p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('pt')}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                lang === 'pt'
                  ? 'bg-[#1E4E8C] text-white'
                  : 'text-[#5F748D] hover:text-[#132238]'
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-[#1E4E8C] text-white'
                  : 'text-[#5F748D] hover:text-[#132238]'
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
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C8D9EA] bg-white text-[#3E526A] transition-colors hover:border-[#1E4E8C] hover:bg-[#E6F0FA] hover:text-[#1E4E8C]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C8D9EA] bg-white text-[#3E526A] transition-colors hover:border-[#1E4E8C] hover:bg-[#E6F0FA] hover:text-[#1E4E8C]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E4E8C] bg-[#1E4E8C] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#173D6E]"
          >
            <FileText className="h-3.5 w-3.5" />
            {t.resume}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <div
            className="inline-flex items-center rounded-full border border-[#C8D9EA] bg-white p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('pt')}
              className={`cursor-pointer rounded-full px-2 py-0.5 ${
                lang === 'pt' ? 'bg-[#1E4E8C] text-white' : 'text-[#5F748D]'
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`cursor-pointer rounded-full px-2 py-0.5 ${
                lang === 'en' ? 'bg-[#1E4E8C] text-white' : 'text-[#5F748D]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#C8D9EA] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="cursor-pointer rounded-lg px-2 py-1.5 text-left text-sm font-medium text-[#132238] hover:bg-[#EBF2F9]"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#C8D9EA] pt-4">
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E4E8C] px-3 py-1.5 text-xs font-semibold text-white"
            >
              <FileText className="h-3.5 w-3.5" />
              {t.resume}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D9EA] bg-[#F5F9FD] px-3 py-1.5 text-xs font-medium text-[#3E526A]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D9EA] bg-[#F5F9FD] px-3 py-1.5 text-xs font-medium text-[#3E526A]"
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
