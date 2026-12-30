import { ArrowDownRight } from 'lucide-react';
import { developmentProcess } from '../data/portfolio';

const Process = () => (
  <section id="process" className="process-section">
    <div className="portfolio-section-inner">
      <header className="editorial-section-heading">
        <p className="section-kicker">How I work / 05</p>
        <h2>A clear path from idea to release.</h2>
        <p>
          Good work starts with shared context. Each stage keeps decisions visible
          and gives the project a chance to improve before it ships.
        </p>
      </header>

      <ol className="process-list">
        {developmentProcess.map((step) => (
          <li key={step.number} className="process-step">
            <span className="process-number">{step.number}</span>
            <div className="process-step-copy">
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
            <ArrowDownRight className="process-step-arrow" size={20} aria-hidden="true" />
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
