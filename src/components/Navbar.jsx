import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Menu,
  MessageCircle,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { navigation } from '../data/portfolio';

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <path d="M17.5 6.5h.01" />
  </svg>
);

const socialLinks = [
  { label: 'GitHub', Icon: GitHubIcon, href: 'https://github.com/jezua-palma' },
  { label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/jezua-errol-palma-30b1561bb/' },
  { label: 'Facebook', Icon: FacebookIcon, href: 'https://www.facebook.com/jezua.palma' },
  { label: 'Instagram', Icon: InstagramIcon, href: 'https://www.instagram.com/jezua.errol_/' },
];

const Navbar = ({
  theme,
  setTheme,
  currentPath = '/',
  onNavigate,
  onAssistantOpen,
  isProjectRoute = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const activePath = isProjectRoute
    ? '/projects'
    : currentPath.startsWith('/about/')
      ? '/about'
      : currentPath;

  useEffect(() => {
    if (!isOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  const handleNavigate = (event, path) => {
    event.preventDefault();
    setIsOpen(false);
    onNavigate(path);
  };

  const toggleCv = () => {
    setIsOpen(false);
    setTheme(theme === 'dark-dashboard' ? 'white-cv' : 'dark-dashboard');
  };

  return (
    <>
      <header className="mobile-topbar no-print">
        <a
          href="/"
          onClick={(event) => handleNavigate(event, '/')}
          className="mobile-topbar-brand"
          aria-label="Jezua Palma, home"
        >
          <img src="/assets/profile.jpg?v=20260605" alt="" />
          <span>Jezua Palma</span>
        </a>
        <div className="mobile-topbar-actions">
          <button type="button" className="sidebar-cv-toggle" onClick={toggleCv}>
            {theme === 'dark-dashboard'
              ? <Sun size={16} aria-hidden="true" />
              : <Moon size={16} aria-hidden="true" />}
            <span>{theme === 'dark-dashboard' ? 'CV' : 'Portfolio'}</span>
          </button>
          <button
            type="button"
            className="sidebar-menu-toggle"
            aria-label={isOpen ? 'Close portfolio navigation' : 'Open portfolio navigation'}
            aria-expanded={isOpen}
            aria-controls="portfolio-sidebar-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen
              ? <X size={20} aria-hidden="true" />
              : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <aside className={`portfolio-sidebar no-print${isOpen ? ' is-open' : ''}`}>
        <div className="sidebar-profile">
          <a
            href="/"
            onClick={(event) => handleNavigate(event, '/')}
            className="sidebar-profile-link"
            aria-label="Jezua Palma, home"
          >
            <img className="sidebar-profile-photo" src="/assets/profile.jpg?v=20260605" alt="Jezua Palma" />
            <span className="sidebar-profile-name">Jezua Palma</span>
          </a>
          <span className="sidebar-profile-role">Full Stack Web Developer</span>
          <span className="sidebar-profile-location">Siniloan, Laguna · Philippines</span>

          <div className="sidebar-socials" aria-label="Social profiles">
            {socialLinks.map(({ label, Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <nav
          id="portfolio-sidebar-navigation"
          className="sidebar-navigation"
          aria-label="Portfolio pages"
          inert={!isOpen && typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches}
        >
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => handleNavigate(event, item.href)}
              className={`sidebar-navigation-link${activePath === item.href ? ' is-active' : ''}`}
              aria-current={activePath === item.href ? 'page' : undefined}
            >
              <span className="sidebar-navigation-index">{String(index + 1).padStart(2, '0')}</span>
              <span>{item.name}</span>
              <ArrowUpRight className="sidebar-navigation-arrow" size={15} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <a
            className="sidebar-contact-link"
            href="/contact"
            onClick={(event) => handleNavigate(event, '/contact')}
          >
            <span>Have a project in mind?</span>
            <strong>Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" /></strong>
          </a>
          {theme === 'dark-dashboard' && (
            <button
              type="button"
              className="sidebar-cv-button"
              onClick={() => {
                setIsOpen(false);
                onAssistantOpen();
              }}
            >
              <MessageCircle size={16} aria-hidden="true" />
              Ask POLENG
            </button>
          )}
          <button type="button" className="sidebar-cv-button" onClick={toggleCv}>
            {theme === 'dark-dashboard'
              ? <Sun size={16} aria-hidden="true" />
              : <Moon size={16} aria-hidden="true" />}
            {theme === 'dark-dashboard' ? 'View printable CV' : 'Back to portfolio'}
          </button>
          <p>© {new Date().getFullYear()} Jezua Palma</p>
        </div>
      </aside>

      {isOpen && (
        <button
          type="button"
          className="sidebar-mobile-backdrop no-print"
          aria-label="Close portfolio navigation"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
