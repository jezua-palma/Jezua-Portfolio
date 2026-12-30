import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { CONTACT_EMAIL } from '../contact';
import { navigation } from '../data/portfolio';

const socialLinks = [
  { label: 'GitHub', initials: 'GH', href: 'https://github.com/jezua-palma' },
  { label: 'LinkedIn', initials: 'in', href: 'https://www.linkedin.com/in/jezua-errol-palma-30b1561bb/' },
  { label: 'Facebook', initials: 'f', href: 'https://www.facebook.com/jezua.palma' },
  { label: 'Instagram', initials: 'ig', href: 'https://www.instagram.com/jezua.errol_/' },
];

const Navbar = ({ theme, setTheme, isProjectRoute = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    let frameId = 0;
    const updateActiveSection = () => {
      frameId = 0;
      if (theme !== 'dark-dashboard' || isProjectRoute) return;

      const currentSection = navigation.find(({ href }) => {
        const element = document.querySelector(href);
        if (!element) return false;
        const bounds = element.getBoundingClientRect();
        return bounds.top <= 180 && bounds.bottom > 180;
      });

      if (currentSection) setActiveSection(currentSection.href.slice(1));
    };

    const handleScroll = () => {
      if (!frameId) frameId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [theme, isProjectRoute]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  const handleSectionClick = (event, href) => {
    event.preventDefault();
    setIsOpen(false);
    if (theme === 'white-cv') {
      setTheme('dark-dashboard');
      window.setTimeout(() => {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        else window.location.href = `/${href}`;
      }, 120);
      return;
    }

    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    else window.location.href = `/${href}`;
  };

  const toggleCv = () => {
    setIsOpen(false);
    setTheme(theme === 'dark-dashboard' ? 'white-cv' : 'dark-dashboard');
  };

  return (
    <>
      <header className="mobile-topbar no-print">
        <a
          href={isProjectRoute ? '/#home' : '#home'}
          onClick={(event) => handleSectionClick(event, '#home')}
          className="mobile-topbar-brand"
          aria-label="Jezua Palma, home"
        >
          <img src="/assets/profile.jpg?v=20260605" alt="" />
          <span>Jezua Palma</span>
        </a>
        <div className="mobile-topbar-actions">
          <button type="button" className="sidebar-cv-toggle" onClick={toggleCv}>
            {theme === 'dark-dashboard' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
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
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <aside className={`portfolio-sidebar no-print${isOpen ? ' is-open' : ''}`}>
        <div className="sidebar-profile">
          <a
            href={isProjectRoute ? '/#home' : '#home'}
            onClick={(event) => handleSectionClick(event, '#home')}
            className="sidebar-profile-link"
            aria-label="Jezua Palma, home"
          >
            <img className="sidebar-profile-photo" src="/assets/profile.jpg?v=20260605" alt="Jezua Palma" />
            <span className="sidebar-profile-name">Jezua Palma</span>
          </a>
          <span className="sidebar-profile-role">Full Stack Web Developer</span>
          <span className="sidebar-profile-location">Siniloan, Laguna · Philippines</span>

          <div className="sidebar-socials" aria-label="Social profiles">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                {social.initials}
              </a>
            ))}
          </div>
        </div>

        <nav id="portfolio-sidebar-navigation" className="sidebar-navigation" aria-label="Portfolio sections" inert={!isOpen && typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches}>
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={isProjectRoute ? `/${item.href}` : item.href}
              onClick={(event) => handleSectionClick(event, item.href)}
              className={`sidebar-navigation-link${activeSection === item.href.slice(1) ? ' is-active' : ''}${index === 0 || item.href === '#about' ? ' sidebar-navigation-break' : ''}`}
              aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}
            >
              <span className="sidebar-navigation-index">{String(index + 1).padStart(2, '0')}</span>
              <span>{item.name}</span>
              <ArrowUpRight className="sidebar-navigation-arrow" size={15} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <a className="sidebar-contact-link" href={`mailto:${CONTACT_EMAIL}`}>
            <span>Have a project in mind?</span>
            <strong>Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" /></strong>
          </a>
          <button type="button" className="sidebar-cv-button" onClick={toggleCv}>
            {theme === 'dark-dashboard' ? <Sun size={16} aria-hidden="true" /> : <ArrowLeft size={16} aria-hidden="true" />}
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
