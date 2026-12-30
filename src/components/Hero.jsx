import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Briefcase, Code2, Database, Layers, MapPin } from 'lucide-react';
import { CONTACT_EMAIL } from '../contact';
import { projects, services } from '../data/portfolio';

const tools = ['React', 'JavaScript', 'Python', 'Flask', 'MySQL', 'Bubble.io'];

const Hero = () => {
  const featuredProject = projects[0];

  const scrollToSection = (event, selector) => {
    event.preventDefault();
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="dashboard-hero">
      <header className="dashboard-intro">
        <div className="dashboard-intro-topline">
          <p className="dashboard-eyebrow">Portfolio / 2026</p>
          <span className="availability-pill"><span /> Open to opportunities</span>
        </div>
        <h1>Useful software, <span>thoughtfully built.</span></h1>
        <p className="dashboard-intro-copy">
          I&apos;m Jezua Palma, a Full Stack Web Developer building responsive websites
          and applications across the interface, backend, and data.
        </p>
        <div className="dashboard-intro-actions">
          <a href="#projects" onClick={(event) => scrollToSection(event, '#projects')} className="dashboard-primary-link">
            Explore projects <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="dashboard-text-link">
            Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="dashboard-tools-strip" aria-label="Tools I work with">
        <div className="tools-strip-label">
          <span>Tools &amp; practice</span>
          <strong>What I work with</strong>
        </div>
        <div className="tools-strip-list">
          {tools.map((tool) => <span key={tool}>{tool}</span>)}
        </div>
      </div>

      <div className="hero-bento-grid">
        <motion.article
          className="bento-card profile-bento-card"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="profile-bento-photo-wrap">
            <img src="/assets/profile.jpg?v=20260605" alt="Jezua Palma" className="profile-bento-photo" />
            <span className="profile-photo-status" aria-label="Available for opportunities" />
          </div>
          <p className="bento-card-kicker">Hi, I&apos;m</p>
          <h2>Jezua Palma</h2>
          <p className="profile-bento-role">Full Stack Web Developer</p>
          <div className="profile-bento-location"><MapPin size={14} aria-hidden="true" /> Siniloan, Laguna, Philippines</div>
          <a href={`mailto:${CONTACT_EMAIL}`} className="profile-bento-email">
            Get in touch <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </motion.article>

        <motion.article
          className="bento-card featured-work-bento"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06 }}
        >
          <div className="bento-card-heading">
            <span className="bento-icon"><Layers size={17} aria-hidden="true" /></span>
            <div>
              <p className="bento-card-kicker">Selected project</p>
              <h2>{featuredProject.title}</h2>
            </div>
            <span className="bento-card-index">01</span>
          </div>
          <p className="featured-work-description">{featuredProject.desc}</p>
          <div className="featured-project-art" aria-hidden="true">
            <div className="project-art-window">
              <div className="project-art-toolbar"><i /><i /><i /><span>PROJECT / {featuredProject.category.toUpperCase()}</span></div>
              <strong>{featuredProject.title}</strong>
              <span className="project-art-rule" />
              <div className="project-art-tags">
                {featuredProject.tech.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}
              </div>
            </div>
          </div>
          <div className="bento-card-actions">
            <a href={`/projects/${featuredProject.id}`} className="bento-card-link">
              Read the case study <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <span className="bento-card-note">A closer look at the build</span>
          </div>
        </motion.article>

        <motion.article
          className="bento-card focus-bento-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
        >
          <div className="bento-card-heading">
            <span className="bento-icon"><Code2 size={17} aria-hidden="true" /></span>
            <div>
              <p className="bento-card-kicker">Focus</p>
              <h2>From the UI to the data.</h2>
            </div>
          </div>
          <div className="focus-illustration" aria-hidden="true">
            <div className="focus-illustration-core"><Code2 size={32} /></div>
            <span className="focus-orbit focus-orbit-one"><Layers size={16} /></span>
            <span className="focus-orbit focus-orbit-two"><Database size={16} /></span>
          </div>
          <p className="focus-bento-copy">Responsive interfaces, application logic, and practical integrations—designed to work together.</p>
        </motion.article>

        <motion.article
          className="bento-card services-bento-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
        >
          <div className="bento-card-heading">
            <span className="bento-icon"><Briefcase size={17} aria-hidden="true" /></span>
            <div>
              <p className="bento-card-kicker">Services</p>
              <h2>Ways I can help</h2>
            </div>
          </div>
          <ul className="bento-services-list">
            {services.slice(0, 4).map((service, index) => (
              <li key={service.title}>
                <span>{service.title}</span>
                <span className="bento-service-index">{String(index + 1).padStart(2, '0')}</span>
              </li>
            ))}
          </ul>
          <a href="#services" onClick={(event) => scrollToSection(event, '#services')} className="bento-card-link">
            See all services <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </motion.article>
      </div>
    </section>
  );
};

export default Hero;
