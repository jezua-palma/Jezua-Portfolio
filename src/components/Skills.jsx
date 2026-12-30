import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Laptop, Database, Cpu, Wrench, Palette } from 'lucide-react';
import { skillCategories, skillsByCategory } from '../data/portfolio';

const categoryIcons = {
  frontend: Laptop,
  backend: Database,
  design: Palette,
  tools: Wrench,
  ai: Cpu,
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('frontend');

  return (
    <section id="skills" className="skills-section">
      <div className="portfolio-section-inner">
        <header className="editorial-section-heading">
          <p className="section-kicker">Tools & practice / 04</p>
          <h2>A toolkit shaped by the work.</h2>
          <p>
            Technologies and methods I use across interface development,
            application logic, design, and workflow automation.
          </p>
        </header>

        <div className="skills-showcase">
          <div className="skills-category-list" role="tablist" aria-label="Technology categories">
            {skillCategories.map((category) => {
              const Icon = categoryIcons[category.id];
              const selected = activeTab === category.id;

              return (
                <button
                  key={category.id}
                  id={`skills-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  onClick={() => setActiveTab(category.id)}
                  className={`skills-category-button${selected ? ' is-active' : ''}`}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>

          <div
            id="skills-panel"
            className="skills-technology-panel"
            role="tabpanel"
            aria-labelledby={`skills-tab-${activeTab}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                className="skills-technology-list"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                {skillsByCategory[activeTab].map(({ name }) => (
                  <span key={name} className="technology-chip">{name}</span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
