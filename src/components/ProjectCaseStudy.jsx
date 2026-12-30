import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Code2 } from 'lucide-react';
import { projects } from '../data/portfolio';

const ProjectCaseStudy = ({ projectId }) => {
  const project = projects.find(({ id }) => id === projectId);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = project ? `${project.title} | Jezua Palma` : 'Project not found | Jezua Palma';
    return () => {
      document.title = previousTitle;
    };
  }, [project]);

  if (!project) {
    return (
      <main className="case-study-page">
        <div className="case-study-inner">
          <p className="section-kicker">Project / Not found</p>
          <h1>This project isn’t in the portfolio.</h1>
          <a className="case-study-back" href="/">
            <ArrowLeft size={17} aria-hidden="true" />
            Return to all projects
          </a>
        </div>
      </main>
    );
  }

  const { details } = project;

  return (
    <main className="case-study-page">
      <div className="case-study-inner">
        <a className="case-study-back" href="/#projects">
          <ArrowLeft size={17} aria-hidden="true" />
          All projects
        </a>

        <header className="case-study-header">
          <p className="section-kicker">{project.category} / Case study</p>
          <h1>{project.title}</h1>
          <p className="case-study-intro">{project.desc}</p>
          <div className="case-study-actions">
            {project.liveUrl && (
              <a className="case-study-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                Open live project <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a className="case-study-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
                <Code2 size={17} aria-hidden="true" /> Source code
              </a>
            )}
          </div>
        </header>

        <div className={`case-study-visual case-study-visual-${project.category}`} aria-hidden="true">
          <span className="case-study-visual-index">PROJECT FILE / {project.id}</span>
          <strong>{project.title}</strong>
          <span className="case-study-visual-rule" />
          <div className="case-study-tech-list">
            {project.tech.slice(0, 5).map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>

        <div className="case-study-content">
          <section>
            <p className="section-kicker">01 / The problem</p>
            <h2>What needed solving</h2>
            <p>{details.problem}</p>
          </section>
          <section>
            <p className="section-kicker">02 / The approach</p>
            <h2>How it was put together</h2>
            <p>{details.solution}</p>
          </section>
          <section>
            <p className="section-kicker">03 / Design & engineering</p>
            <div className="case-study-focus-grid">
              <div>
                <h3>Interface</h3>
                <p>{details.designFocus}</p>
              </div>
              <div>
                <h3>Implementation</h3>
                <p>{details.devFocus}</p>
              </div>
            </div>
          </section>
          <section>
            <p className="section-kicker">04 / Selected features</p>
            <ul className="case-study-features">
              {details.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
          <section>
            <p className="section-kicker">Tools used</p>
            <div className="case-study-tech-list">
              {project.tech.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </section>
        </div>

        <footer className="case-study-footer">
          <p>Have a project with a similar challenge?</p>
          <a href="/#contact">Let’s talk <ArrowUpRight size={17} aria-hidden="true" /></a>
        </footer>
      </div>
    </main>
  );
};

export default ProjectCaseStudy;
