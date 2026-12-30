import { CalendarDays, GraduationCap, Mail, MapPin } from 'lucide-react';
import { CONTACT_EMAIL } from '../contact';
import { aboutHighlights, getAge } from '../data/portfolio';

const About = () => {
  const age = getAge();

  const profileDetails = [
    { Icon: GraduationCap, label: 'Education', value: 'BS Information Technology, Laguna State Polytechnic University' },
    { Icon: MapPin, label: 'Based in', value: 'Siniloan, Laguna, Philippines' },
    { Icon: CalendarDays, label: 'Graduated', value: '2026 · Animation & Motion Graphics specialization' },
    { Icon: Mail, label: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  ];

  return (
    <section id="about" className="about-page profile-subpage">
      <div className="profile-page-inner">
        <header className="editorial-section-heading">
          <p className="section-kicker">About / 01</p>
          <h1>Design-minded development, grounded in real needs.</h1>
          <p>
            I&apos;m Jezua Palma, a {age}-year-old full stack developer who works across
            interface design, frontend implementation, and practical application features.
          </p>
        </header>

        <div className="about-page-layout">
          <div className="about-page-story">
            <h2>Useful work starts with understanding the people who use it.</h2>
            <p>
              I turn clear requirements into websites and web applications that are
              responsive, understandable, and built to support a real workflow.
              My experience includes React interfaces, Python and Flask apps,
              database-backed projects, and Bubble.io CRM modules.
            </p>
            <div className="about-strength-list">
              {aboutHighlights.map(({ title, desc }, index) => (
                <article className="about-strength" key={title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="about-details-panel" aria-label="Profile details">
            <h2>Profile</h2>
            <dl>
              {profileDetails.map(({ Icon, label, value, href }) => (
                <div className="about-detail-row" key={label}>
                  <dt><Icon size={16} aria-hidden="true" />{label}</dt>
                  <dd>{href ? <a href={href}>{value}</a> : value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
