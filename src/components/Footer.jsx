import { ArrowUpRight } from 'lucide-react';

const Footer = ({ onNavigate }) => (
  <footer className="portfolio-footer no-print">
    <span>© {new Date().getFullYear()} Jezua Palma</span>
    <span>Full Stack Developer · UI/UX</span>
    <a
      href="/contact"
      onClick={(event) => {
        event.preventDefault();
        onNavigate('/contact');
      }}
    >
      Contact <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  </footer>
);

export default Footer;
