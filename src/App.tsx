import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CategoryPage } from './components/CategoryPage';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { StudioCursor } from './components/StudioCursor';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { TRANSLATIONS } from './i18n/translations';
import type { CategoryRoute, Language, Project } from './types';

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
  const [catalogFilter, setCatalogFilter] = useState<CategoryRoute>('all');
  const [activeSection, setActiveSection] = useState<string>('topo');
  const [modalState, setModalState] = useState<{ project: Project; list: Project[] } | null>(null);

  const { scrollToTarget } = useSmoothScroll({ isPaused: Boolean(modalState) });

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

    const sectionIds = ['topo', 'projetos', 'sobre', 'habilidades', 'contato'];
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
      { rootMargin: '-20% 0px -45% 0px', threshold: [0.08, 0.25, 0.5] }
    );

    const onScrollBottom = () => {
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contato');
      }
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', onScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollBottom);
    };
  }, [activeCategory]);

  useEffect(() => {
    if (activeCategory !== null) {
      scrollToTarget(0, { immediate: true });
    }
    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(rafId);
  }, [activeCategory, scrollToTarget]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenCategory = (category: CategoryRoute) => {
    setModalState(null);
    setActiveCategory(category);
    window.history.pushState(null, '', `#projetos/${category}`);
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
        scrollToTarget(0);
      } else {
        scrollToTarget(`#${sectionId}`, { offset: -72 });
      }
    };

    if (wasInCategory) {
      requestAnimationFrame(() => requestAnimationFrame(scrollNow));
    } else {
      scrollNow();
    }
  };

  const handleOpenProject = (project: Project, list: Project[]) => {
    setModalState({ project, list });
  };

  const handleSelectModalProject = (project: Project) => {
    setModalState((prev) => (prev ? { ...prev, project } : { project, list: [project] }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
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
              onOpenProject={handleOpenProject}
              onBackHome={() => handleNavigateHome('projetos')}
            />
          ) : (
            <>
              <HeroSection
                hero={t.hero}
                theme={theme}
                onScrollToSection={(id) => handleNavigateHome(id)}
              />
              <MarqueeStrip
                items={t.marquee}
                ariaLabel={lang === 'pt' ? 'Áreas de atuação' : 'Focus areas'}
              />
              <ProjectsSection
                lang={lang}
                t={t.projects}
                activeCatalogFilter={catalogFilter}
                onCatalogFilterChange={setCatalogFilter}
                onOpenCategory={handleOpenCategory}
                onOpenProject={handleOpenProject}
                isModalOpen={Boolean(modalState)}
              />
              <AboutSection
                about={t.about}
                onScrollToSection={(target) => scrollToTarget(target, { offset: -96 })}
              />
              <SkillsSection
                lang={lang}
                t={t.skills}
                onOpenProject={handleOpenProject}
              />
            </>
          )}
        </main>

        <ContactSection
          t={t.contact}
          backToTopLabel={t.nav.backToTop}
          onScrollToTop={() => scrollToTarget(0)}
        />

        <ProjectModal
          project={modalState?.project ?? null}
          projectsList={modalState?.list ?? []}
          lang={lang}
          t={t.projects}
          onSelectProject={handleSelectModalProject}
          onClose={() => setModalState(null)}
        />

        <StudioCursor />
      </div>
    </MotionConfig>
  );
}

export default App;
