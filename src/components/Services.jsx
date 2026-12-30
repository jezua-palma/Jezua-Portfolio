import { Code, Database, Layers, Monitor, PenTool, Wrench, ArrowUpRight } from 'lucide-react';
import { services } from '../data/portfolio';

const serviceIcons = {
  Monitor,
  Layers,
  Code,
  Database,
  PenTool,
  Wrench,
};

const Services = () => (
  <section id="services" className="services-page services-section">
    <div className="services-page-inner">
      <header className="editorial-section-heading">
        <p className="section-kicker">Ways I can help / 02</p>
        <h1>From the first screen to the working system.</h1>
        <p>
          Practical design and development support for teams that need a clear,
          usable digital product.
        </p>
      </header>

      <div className="services-list">
        {services.map((service, index) => {
          const Icon = serviceIcons[service.icon];

          return (
            <article key={service.title} className="service-row">
              <span className="service-row-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="service-row-icon" aria-hidden="true"><Icon size={20} /></span>
              <div className="service-row-copy">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
              <ArrowUpRight className="service-row-arrow" size={18} aria-hidden="true" />
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Services;
