import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Services from './components/Services';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrintableCV from './components/PrintableCV';
import ProjectCaseStudy from './components/ProjectCaseStudy';
import ProfilePage from './components/ProfilePage';
import { navigation } from './data/portfolio';

const AIAssistant = lazy(() => import('./components/AIAssistant'));

const normalizePath = (path) => {
  const trimmedPath = path.replace(/\/+$/, '');
  return trimmedPath || '/';
};

const getProjectRouteId = (path) => {
  const match = path.match(/^\/projects\/([a-z0-9-]+)$/);
  return match ? match[1] : null;
};

const getPageTitle = (path) => {
  const page = navigation.find(({ href }) => href === path);
  if (page) return page.name;
  if (path.startsWith('/about/')) return 'About';
  return 'Portfolio';
};

function App() {
  const [theme, setTheme] = useState('dark-dashboard');
  const [aiAssistantActive, setAiAssistantActive] = useState(false);
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));
  const projectRouteId = getProjectRouteId(pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
      setTheme('dark-dashboard');
      setAiAssistantActive(false);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!projectRouteId) document.title = `${getPageTitle(pathname)} | Jezua Palma`;
  }, [pathname, projectRouteId]);

  const navigateTo = useCallback((path) => {
    const nextPath = normalizePath(path);
    if (nextPath !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', nextPath);
    }

    setPathname(nextPath);
    setTheme('dark-dashboard');
    setAiAssistantActive(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const renderPage = () => {
    if (pathname === '/') return <Hero onNavigate={navigateTo} />;
    if (pathname === '/projects') return <Projects />;
    if (pathname === '/services') return <Services />;
    if (pathname === '/tech-stack') return <Skills />;
    if (pathname === '/contact') return <Contact />;
    if (pathname === '/about' || pathname.startsWith('/about/')) {
      return (
        <ProfilePage
          pathname={pathname}
          onNavigate={navigateTo}
          pages={{ about: About, experience: Experience, process: Process, credentials: Certificates }}
        />
      );
    }

    return (
      <section className="route-not-found">
        <p className="section-kicker">Page not found</p>
        <h1>This page isn&apos;t available.</h1>
        <button type="button" className="gold-button" onClick={() => navigateTo('/')}>
          Return home
        </button>
      </section>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={`app-shell ${theme === 'dark-dashboard' ? 'dashboard-theme' : 'cv-theme'}${projectRouteId ? ' case-study-shell' : ''}`}>
        <AnimatePresence mode="wait">
          {theme === 'white-cv' ? (
            <motion.div
              key="cv"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <Navbar
                theme={theme}
                setTheme={setTheme}
                currentPath={pathname}
                onNavigate={navigateTo}
                onAssistantOpen={() => setAiAssistantActive(true)}
                isProjectRoute={Boolean(projectRouteId)}
              />
              <div className="portfolio-content portfolio-content-cv">
                <main>
                  <PrintableCV />
                </main>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={projectRouteId ? `project-${projectRouteId}` : pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="portfolio-route"
            >
              <Navbar
                theme={theme}
                setTheme={setTheme}
                currentPath={pathname}
                onNavigate={navigateTo}
                onAssistantOpen={() => setAiAssistantActive(true)}
                isProjectRoute={Boolean(projectRouteId)}
              />
              <div className={`portfolio-content${projectRouteId ? ' portfolio-content-case-study' : ''}`}>
                {projectRouteId ? (
                  <>
                    <ProjectCaseStudy projectId={projectRouteId} />
                    <Footer onNavigate={navigateTo} />
                  </>
                ) : (
                  <>
                    <main className="portfolio-page-main">
                      {renderPage()}
                    </main>
                    <Footer onNavigate={navigateTo} />
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {theme === 'dark-dashboard' && aiAssistantActive && (
            <div className="ai-assistant-container">
              <Suspense fallback={<div className="ai-loading" role="status">Loading POLENG…</div>}>
                <AIAssistant initialOpen onClose={() => setAiAssistantActive(false)} />
              </Suspense>
            </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
