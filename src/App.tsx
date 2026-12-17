import { useEffect, useState } from 'react';
import { CategoryPage } from './components/CategoryPage';
import { ContactSection } from './components/ContactSection';
import { IntroSection } from './components/IntroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TRANSLATIONS } from './i18n/translations';
import type { CategoryRoute, Language } from './types';

const STORAGE_KEY = 'portfolio-sara-lang';
const VALID_CATEGORIES: CategoryRoute[] = ['all', 'web', 'backend', 'design', 'exercises'];

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'pt') {
      return saved;
    }
  } catch {
    // Ignore storage read failures
  }
  return 'pt';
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
  const [activeCategory, setActiveCategory] = useState<CategoryRoute | null>(parseCategoryFromHash);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write failures
    }
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveCategory(parseCategoryFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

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
    <div className="min-h-screen bg-[#EBF2F9] text-[#132238]">
      <Navbar lang={lang} onToggleLang={setLang} t={t.nav} onNavigateHome={handleNavigateHome} />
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
