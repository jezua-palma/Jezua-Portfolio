import { useState } from 'react';
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Monitor,
  Palette,
  PenTool,
  Server,
  Wind,
} from 'lucide-react';
import { techStackItems } from '../data/portfolio';

const pageSize = 5;

const technologyIcons = {
  component: Monitor,
  layers: Layers,
  code: Code2,
  layout: Monitor,
  palette: Palette,
  wind: Wind,
  server: Server,
  database: Database,
  pen: PenTool,
  git: GitBranch,
  box: Box,
  cloud: Cloud,
};

const Skills = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const pageCount = Math.ceil(techStackItems.length / pageSize);
  const visibleItems = techStackItems.slice(
    currentPage * pageSize,
    (currentPage + 1) * pageSize,
  );

  const movePage = (direction) => {
    setCurrentPage((page) => (page + direction + pageCount) % pageCount);
  };

  return (
    <section id="skills" className="skills-page tech-stack-page">
      <div className="tech-stack-page-inner">
        <header className="editorial-section-heading">
          <p className="section-kicker">Technology / 05</p>
          <h1>Tools for thoughtful web products.</h1>
          <p>
            Frontend, backend, and design tools I use to shape responsive
            interfaces and the systems behind them.
          </p>
        </header>

        <div className="tech-stack-carousel" aria-label="Technology stack carousel">
          <div className="tech-stack-carousel-heading">
            <div>
              <span className="tech-stack-count">{techStackItems.length} tools</span>
              <h2>Web development &amp; design</h2>
            </div>
            <div className="tech-stack-controls">
              <button
                type="button"
                onClick={() => movePage(-1)}
                aria-label="Previous tech stack page"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => movePage(1)}
                aria-label="Next tech stack page"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="tech-stack-grid" aria-live="polite">
            {visibleItems.map(({ name, category, icon }) => {
              const Icon = technologyIcons[icon];
              return (
                <article className="tech-stack-card" key={name}>
                  <span className="tech-stack-icon"><Icon size={22} aria-hidden="true" /></span>
                  <div>
                    <h3>{name}</h3>
                    <p>{category}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="tech-stack-pagination">
            <span>Page {currentPage + 1} of {pageCount}</span>
            <div className="tech-stack-page-dots" aria-label="Choose tech stack page">
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  type="button"
                  key={index}
                  aria-label={`Go to tech stack page ${index + 1}`}
                  aria-current={currentPage === index ? 'page' : undefined}
                  className={currentPage === index ? 'is-active' : ''}
                  onClick={() => setCurrentPage(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
