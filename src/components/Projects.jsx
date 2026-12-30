import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  X,
  Terminal,
  Award,
  TrendingUp,
} from 'lucide-react';
import useDialogAccessibility from '../hooks/useDialogAccessibility';
import { projectFilters, projects } from '../data/portfolio';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(() => (
    window.innerWidth <= 680 ? 1 : window.innerWidth <= 1023 ? 2 : 4
  ));
  const [activeModal, setActiveModal] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const modalRef = useRef(null);
  useDialogAccessibility(Boolean(activeModal), () => setActiveModal(null), modalRef);

  const filteredProjects = projects.filter(
    (p) => filter === 'all' || p.category === filter
  );
  const pageCount = Math.max(1, Math.ceil(filteredProjects.length / pageSize));
  const pageStart = currentPage * pageSize;
  const visibleProjects = filteredProjects.slice(pageStart, pageStart + pageSize);

  useEffect(() => {
    const updatePageSize = () => {
      const nextPageSize = window.innerWidth <= 680 ? 1 : window.innerWidth <= 1023 ? 2 : 4;
      setPageSize((currentSize) => (currentSize === nextPageSize ? currentSize : nextPageSize));
      setCurrentPage(0);
    };

    window.addEventListener('resize', updatePageSize);
    return () => window.removeEventListener('resize', updatePageSize);
  }, []);

  return (
    <section id="projects" className={`projects-page projects-editorial${activeModal ? ' z-50' : ''}`}>
      <div className="glow-sphere w-[500px] h-[500px] bg-neon-cyan/5 -bottom-20 -left-20" />

      <div className="project-page-inner">
        
        {/* Title */}
        <div className="text-center mb-12 sm:mb-16">
          <p className="section-kicker">Selected work / 03</p>
          <h1>Selected projects.</h1>
          <p>Web applications and interfaces built to solve practical problems.</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {projectFilters.map((opt) => (
            <button
              key={opt.id}
              onClick={() => {
                setFilter(opt.id);
                setCurrentPage(0);
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-all duration-300 ${
                filter === opt.id
                  ? 'bg-white/5 border-neon-cyan text-white shadow-[0_0_15px_rgba(0,240,255,0.1)]'
                  : 'bg-white/1 border-white/5 text-gray-400 hover:text-white hover:border-white/10 hover:bg-white/2'
              }`}
            >
              {opt.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="project-results-grid" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((proj, index) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col h-full"
              >
                <article className="project-showcase-card group flex flex-col h-full relative glass-panel border border-white/5 overflow-hidden rounded-2xl">
                  <div className="project-card-visual" aria-hidden="true">
                    <span className="project-card-index">PROJECT / {String(pageStart + index + 1).padStart(2, '0')}</span>
                    <span className="project-card-category">
                      {proj.category === 'ai' && <Sparkles size={14} />}
                      {proj.category}
                    </span>
                    <span className="project-card-visual-title">{proj.title}</span>
                    <span className="project-card-visual-line" />
                  </div>

                  <div className="p-6 flex flex-col h-full justify-between space-y-5">
                    <div>
                      <h3 className="text-lg font-bold text-white">{proj.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed mt-2 mb-4 line-clamp-3">
                        {proj.desc}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tech.map((badge) => (
                          <span key={badge} className="project-tech-chip">{badge}</span>
                        ))}
                      </div>
                    </div>

                    <div className="project-card-actions">
                      <button
                        type="button"
                        onClick={() => { setActiveModal(proj); setActiveTab('overview'); }}
                        className="magnetic-target group flex items-center space-x-1.5 px-3.5 py-2 rounded-lg border border-white/15 bg-white/5 text-[11px] font-bold text-white hover:bg-white/10 transition-all duration-300"
                      >
                        <span>Quick overview</span>
                        <span aria-hidden="true">&rarr;</span>
                      </button>
                      <a
                        href={`/projects/${proj.id}`}
                        className="project-case-study-link"
                      >
                        Case study <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      <div className="flex space-x-2">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="magnetic-target p-2 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/20 transition-all"
                            aria-label={`${proj.title} source code`}
                          >
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                              <path d="M9 18c-4.51 2-5-2-7-2" />
                            </svg>
                          </a>
                        )}
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="magnetic-target p-2 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/20 transition-all"
                            aria-label={`${proj.title} live demo`}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="project-pagination">
          <button
            type="button"
            onClick={() => setCurrentPage((page) => (page - 1 + pageCount) % pageCount)}
            aria-label="Previous projects"
            disabled={pageCount <= 1}
          >
            <ChevronLeft size={16} aria-hidden="true" />
            Previous
          </button>
          <span aria-live="polite">
            Showing {pageStart + 1}–{Math.min(pageStart + pageSize, filteredProjects.length)} of {filteredProjects.length}
          </span>
          <button
            type="button"
            onClick={() => setCurrentPage((page) => (page + 1) % pageCount)}
            aria-label="Next projects"
            disabled={pageCount <= 1}
          >
            Next
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Showcase Modal */}
        {createPortal(
          <AnimatePresence>
            {activeModal && (
              <div className="fixed inset-0 z-[9999] flex items-start sm:items-center justify-center overflow-y-auto overscroll-contain p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveModal(null)}
                className="absolute inset-0 bg-[#030014]/90 backdrop-blur-md cursor-pointer z-0"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ scale: 0.95, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 20, opacity: 0 }}
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-case-study-title"
                className="relative z-10 my-auto max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#0b0825] p-5 shadow-2xl sm:p-8"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveModal(null)}
                  aria-label="Close project case study"
                  className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white transition-all z-20"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Content */}
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] sm:text-xs font-semibold text-neon-cyan uppercase tracking-widest font-mono">
                      Project Case Study
                    </span>
                    <h3 id="project-case-study-title" className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                      {activeModal.title}
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm mt-3 leading-relaxed">
                      {activeModal.desc}
                    </p>
                  </div>

                  {/* Rebranded Developer & Designer Metadata Tag */}
                  <div className="grid grid-cols-2 gap-4 p-4 rounded-xl border border-white/5 bg-white/2 backdrop-blur-sm text-xs select-none">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-mono text-neon-cyan">My Contribution Role</span>
                      <div className="text-white font-bold tracking-wide">Lead Developer & Designer</div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-mono text-neon-violet">Methodology</span>
                      <div className="text-white font-bold tracking-wide">Dynamic UI & Scalable Code</div>
                    </div>
                  </div>

                  {/* Sleek Interactive Tab Switcher Navigation */}
                  <div className="flex border-b border-white/5 pb-2 overflow-x-auto gap-2 scrollbar-none">
                    <button
                      onClick={() => setActiveTab('overview')}
                      className={`flex items-center space-x-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all duration-300 ${
                        activeTab === 'overview'
                          ? 'bg-neon-cyan/10 border-neon-cyan/40 text-neon-cyan shadow-[0_0_15px_rgba(0,240,255,0.1)]'
                          : 'bg-white/2 border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Challenge & Overview</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('blueprint')}
                      className={`flex items-center space-x-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all duration-300 ${
                        activeTab === 'blueprint'
                          ? 'bg-neon-violet/10 border-neon-violet/40 text-neon-violet shadow-[0_0_15px_rgba(147,51,234,0.1)]'
                          : 'bg-white/2 border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Design & Blueprint</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('takeaway')}
                      className={`flex items-center space-x-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all duration-300 ${
                        activeTab === 'takeaway'
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                          : 'bg-white/2 border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>Takeaway & Metrics</span>
                    </button>
                  </div>

                  {/* Dynamic Tab Panels Content */}
                  <AnimatePresence mode="wait">
                    {activeTab === 'overview' && (
                      <motion.div
                        key="overview"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-6"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                          <div className="space-y-2">
                            <h4 className="text-xs sm:text-sm font-bold text-white font-mono uppercase tracking-wider text-neon-rose flex items-center space-x-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-neon-rose" />
                              <span>The Challenge</span>
                            </h4>
                            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{activeModal.details.problem}</p>
                          </div>
                          <div className="space-y-2">
                            <h4 className="text-xs sm:text-sm font-bold text-white font-mono uppercase tracking-wider text-neon-cyan flex items-center space-x-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
                              <span>The Solution Blueprint</span>
                            </h4>
                            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{activeModal.details.solution}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'blueprint' && (
                      <motion.div
                        key="blueprint"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-6 pt-2"
                      >
                        {/* Dual Developer-Designer Focus splits */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="space-y-2 border-l border-neon-violet/20 pl-4 py-1">
                            <h4 className="text-xs sm:text-sm font-bold text-neon-violet font-mono uppercase tracking-wider flex items-center space-x-1.5">
                              <span>Creative Design Focus</span>
                            </h4>
                            <p className="text-gray-400 text-xs leading-relaxed">{activeModal.details.designFocus}</p>
                          </div>
                          <div className="space-y-2 border-l border-neon-cyan/20 pl-4 py-1">
                            <h4 className="text-xs sm:text-sm font-bold text-neon-cyan font-mono uppercase tracking-wider flex items-center space-x-1.5">
                              <span>Technical Developer Focus</span>
                            </h4>
                            <p className="text-gray-400 text-xs leading-relaxed">{activeModal.details.devFocus}</p>
                          </div>
                        </div>

                        {/* Key Deliverables */}
                        <div className="space-y-3 border-t border-white/5 pt-4">
                          <h4 className="text-xs sm:text-sm font-bold text-white font-mono uppercase tracking-wider text-neon-rose">Key Deliverables</h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-400">
                            {activeModal.details.features.map((feat, i) => (
                              <li key={i} className="flex items-center space-x-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-neon-rose flex-shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'takeaway' && (
                      <motion.div
                        key="takeaway"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4 pt-2"
                      >
                        <h4 className="text-xs sm:text-sm font-bold text-emerald-400 font-mono uppercase tracking-wider flex items-center space-x-2">
                          <TrendingUp className="w-4 h-4 text-emerald-400" />
                          <span>Quantified Business Outcome & Metrics</span>
                        </h4>
                        
                        <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-gray-300 text-xs sm:text-sm leading-relaxed shadow-lg shadow-emerald-500/5 relative overflow-hidden">
                          {/* Inner glowing node */}
                          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-2xl rounded-full" />
                          
                          <div className="relative z-10 space-y-3">
                            <p className="italic text-gray-200">
                              "{activeModal.details.outcome}"
                            </p>
                            <div className="flex items-center space-x-1.5 text-[10px] uppercase font-mono text-emerald-400/80 pt-2 border-t border-emerald-500/10">
                              <span>Impact Metric Validated</span>
                            </div>
                          </div>
                        </div>

                        {/* Quick Recruiter Factsheet card */}
                        <div className="p-3 bg-white/2 border border-white/5 rounded-xl text-[11px] text-gray-400 font-mono flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div><strong>Performance Index:</strong> Ultra Low Latency</div>
                          <div><strong>Design Compliance:</strong> 100% WCAG / Responsive</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-white/5 pt-6 gap-4">
                    <div className="flex flex-wrap gap-1">
                      {activeModal.tech.map((badge) => (
                        <span
                          key={badge}
                          className="px-2 py-1 rounded bg-white/5 border border-white/5 text-[10px] text-gray-300 font-mono"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex space-x-3 w-full sm:w-auto">
                      {activeModal.githubUrl && (
                        <a
                          href={activeModal.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 sm:flex-initial px-4 py-2.5 rounded-lg border border-white/15 bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/30 text-xs font-semibold flex items-center justify-center space-x-2 transition-all"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </svg>
                          <span>Source Code</span>
                        </a>
                      )}
                      {activeModal.liveUrl && (
                        <a
                          href={activeModal.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 sm:flex-initial px-4 py-2.5 rounded-lg bg-neon-cyan hover:bg-neon-cyan/90 text-dark font-extrabold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-neon-cyan/20 transition-all"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Launch Live</span>
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      </div>
    </section>
  );
};

export default Projects;
