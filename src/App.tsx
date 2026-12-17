import { useEffect, useState } from 'react';
import { CategoryPage } from './components/CategoryPage';
import { ContactSection } from './components/ContactSection';
import { IntroSection } from './components/IntroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TRANSLATIONS } from './i18n/translations';
import type { CategoryRoute, Language } from './types';

const LANG_STORAGE_KEY = 'portfolio-sara-lang';
const THEME_STORAGE_KEY = 'portfolio-sara-theme';
const VALID_CATEGORIES: CategoryRoute[] = ['all', 'web', 'backend', 'design', 'exercises'];

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'pt') {
      return saved;
    }
  } catch {
    // Ignore storage read failures
  }
  return 'pt';
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage read failures
  }
  return 'light';
}

function parseCategoryFromHash(): CategoryRoute | null {
  const hash = window.location.hash;
  if (hash.startsWith('#projetos/')) {
    const slug = hash.replace('#projetos/', '') as CategoryRoute;
    if (VALID_CATEGORIES.includes(slug)) {
      return slug;
    }
  }
  return null;
}

export function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [activeCategory, setActiveCategory] = useState<CategoryRoute | null>(parseCategoryFromHash);
  const [activeSection, setActiveSection] = useState<string>('sobre');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write failures
    }
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write failures
    }
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveCategory(parseCategoryFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (activeCategory !== null) {
      setActiveSection('projetos');
      return;
    }

    const sectionIds = ['sobre', 'projetos', 'habilidades', 'contato'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeCategory]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenCategory = (category: CategoryRoute) => {
    setActiveCategory(category);
    window.location.hash = `projetos/${category}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionId?: string) => {
    const wasInCategory = activeCategory !== null;
    setActiveCategory(null);

    if (sectionId && sectionId !== 'topo') {
      window.history.pushState(null, '', `#${sectionId}`);
    } else {
      window.history.pushState(null, '', window.location.pathname);
    }

    const scrollNow = () => {
      if (!sectionId || sectionId === 'topo') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (wasInCategory) {
      requestAnimationFrame(() => requestAnimationFrame(scrollNow));
    } else {
      scrollNow();
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        activeSection={activeSection}
        t={t.nav}
        onNavigateHome={handleNavigateHome}
      />
      <main>
        {activeCategory ? (
          <CategoryPage
            category={activeCategory}
            lang={lang}
            t={t.projects}
            onSelectCategory={handleOpenCategory}
            onBackHome={() => handleNavigateHome('projetos')}
          />
        ) : (
          <>
            <IntroSection hero={t.hero} about={t.about} />
            <ProjectsSection t={t.projects} onOpenCategory={handleOpenCategory} />
            <SkillsSection lang={lang} t={t.skills} />
          </>
        )}
      </main>
      <ContactSection t={t.contact} />
    </div>
  );
}

export default App;
