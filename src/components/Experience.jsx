import { useEffect, useState } from 'react';
import { Briefcase, ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react';
import { experienceEvents } from '../data/portfolio';

const Experience = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(() => (window.innerWidth <= 760 ? 1 : 2));
  const pageCount = Math.ceil(experienceEvents.length / pageSize);
  const pageStart = currentPage * pageSize;
  const visibleEvents = experienceEvents.slice(pageStart, pageStart + pageSize);

  useEffect(() => {
    const updatePageSize = () => {
      const nextPageSize = window.innerWidth <= 760 ? 1 : 2;
      setPageSize((currentSize) => (currentSize === nextPageSize ? currentSize : nextPageSize));
      setCurrentPage(0);
    };

    window.addEventListener('resize', updatePageSize);
    return () => window.removeEventListener('resize', updatePageSize);
  }, []);

  const movePage = (direction) => {
    setCurrentPage((page) => (page + direction + pageCount) % pageCount);
  };

  return (
    <section id="experience" className="experience-page profile-subpage">
      <div className="experience-page-inner">
        <header className="editorial-section-heading">
          <p className="section-kicker">Experience / 02</p>
          <h1>Professional experience and education.</h1>
          <p>Selected roles and academic work, presented clearly and in context.</p>
        </header>

        <div className="experience-cards" aria-live="polite">
          {visibleEvents.map((event) => {
            const Icon = event.type === 'education' ? GraduationCap : Briefcase;
            return (
              <article className="experience-card" key={`${event.role}-${event.date}`}>
                <div className="experience-card-heading">
                  <span className="experience-card-icon"><Icon size={18} aria-hidden="true" /></span>
                  <span className="experience-card-date">{event.date}</span>
                </div>
                <h2>{event.role}</h2>
                <p className="experience-card-company">{event.company}</p>
                <p className="experience-card-description">{event.desc}</p>
                {event.highlights.length > 0 && (
                  <ul className="experience-highlights">
                    {event.highlights.slice(0, 2).map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                )}
                <div className="experience-tech-list" aria-label="Technologies used">
                  {event.tech.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </article>
            );
          })}
        </div>

        <div className="experience-pagination">
          <button type="button" onClick={() => movePage(-1)} aria-label="Previous experience page">
            <ChevronLeft size={16} aria-hidden="true" />
            Previous
          </button>
          <span aria-live="polite">Page {currentPage + 1} of {pageCount}</span>
          <button type="button" onClick={() => movePage(1)} aria-label="Next experience page">
            Next
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Experience;
