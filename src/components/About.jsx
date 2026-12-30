import { Terminal, Award, Code2, Users, Calendar } from 'lucide-react';
import { CONTACT_EMAIL } from '../contact';
import { aboutHighlights, getAge, portfolioHighlights } from '../data/portfolio';

const About = () => {
  const age = getAge();

  const stats = [
    { icon: <Code2 className="w-6 h-6 text-neon-cyan" />, number: portfolioHighlights[0].value, label: portfolioHighlights[0].label },
    { icon: <Award className="w-6 h-6 text-neon-violet" />, number: portfolioHighlights[1].value, label: portfolioHighlights[1].label },
    { icon: <Terminal className="w-6 h-6 text-neon-fuchsia" />, number: 'SP Madrid', label: 'Internship experience' },
    { icon: <Users className="w-6 h-6 text-neon-rose" />, number: portfolioHighlights[2].value, label: portfolioHighlights[2].label }
  ];

  return (
    <section id="about" className="about-dashboard relative py-16 sm:py-20 lg:py-24 overflow-hidden border-t border-white/5">
      <div className="glow-sphere w-[300px] h-[300px] bg-neon-violet/10 top-1/3 left-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-12 sm:mb-16 about-reveal-text">
          <p className="section-kicker">About / 04</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Hi, I&apos;m Jezua.
          </h2>
          <div className="mt-3 text-sm text-gray-400">
            I build the systems and interfaces behind useful everyday tools.
          </div>
          <div className="w-16 h-1 bg-gradient-to-r from-neon-cyan to-neon-violet mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative description (Left) */}
          <div className="lg:col-span-7 space-y-6 text-gray-400">
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug about-reveal-text">
              Building useful web experiences from the interface to the data.
            </h3>
            <p className="text-sm sm:text-base leading-relaxed about-reveal-text">
              I&apos;m <strong className="text-white">Jezua Palma</strong>, a <span className="text-neon-cyan font-medium">{age}-year-old</span> Full Stack Web Developer. I enjoy turning practical requirements into responsive interfaces and useful application features.
            </p>
            <p className="text-sm sm:text-base leading-relaxed about-reveal-text">
              I graduated with a Bachelor&apos;s Degree in Information Technology from <strong className="text-white">Laguna State Polytechnic University</strong> in 2026. My work spans React interfaces, Python and Flask applications, database-backed tools, and Bubble.io workflows.
            </p>

            {/* Quick Profile Meta glass card */}
            <div className="glass-panel p-6 rounded-xl space-y-4 border border-white/10 select-none about-reveal-text">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">Profile Details</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="flex min-w-0 items-start space-x-2.5">
                  <Calendar className="w-4 h-4 text-neon-cyan" />
                  <span className="min-w-0 break-words"><strong>Birthday:</strong> October 11, 2003 (Age {age})</span>
                </div>
                <div className="flex min-w-0 items-start space-x-2.5">
                  <Terminal className="w-4 h-4 text-neon-violet" />
                  <span className="min-w-0 break-all"><strong>Email:</strong> {CONTACT_EMAIL}</span>
                </div>
                <div className="flex min-w-0 items-start space-x-2.5">
                  <Award className="w-4 h-4 text-neon-fuchsia" />
                  <span className="min-w-0 break-words"><strong>Education:</strong> LSPU (IT Graduate, Batch 2026, GWA 1.73, Recurring Dean's Lister)</span>
                </div>
                <div className="flex min-w-0 items-start space-x-2.5">
                  <Users className="w-4 h-4 text-neon-rose" />
                  <span className="min-w-0 break-words"><strong>Location:</strong> Siniloan, Laguna, PH</span>
                </div>
              </div>
            </div>

            {/* Highlighted Strengths Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 about-reveal-text">
              {aboutHighlights.map((hl, idx) => (
                <div key={idx} className="flex flex-col space-y-2 border-l border-white/10 pl-4 py-1 hover:border-neon-cyan/50 transition-colors duration-300">
                  <span className="text-sm font-bold text-white">{hl.title}</span>
                  <span className="text-xs text-gray-500 leading-normal">{hl.desc}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Stats & Cards Grid (Right redesigned into 3D interactive tilting layers) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 about-stats-grid">
            {stats.map((st, idx) => (
              <div
                key={idx}
                className="about-stat-card perspective-1000 rounded-2xl flex flex-col justify-between items-center text-center border border-white/5 relative group cursor-default h-[160px] preserve-3d glass-panel overflow-hidden"
              >
                {/* Glossy reflection mirror overlay */}
                <div className="card-shine-overlay" />
                
                {/* Glowing neon top outline on hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                <div className="p-3 mt-4 rounded-xl bg-white/5 border border-white/10 group-hover:border-indigo-500/20 group-hover:bg-indigo-500/5 transition-all duration-300 depth-layer-mid pointer-events-none">
                  {st.icon}
                </div>
                
                <div className="mb-4 depth-layer-high pointer-events-none">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight group-hover:scale-105 transition-transform block">
                    {st.number}
                  </span>
                  <span className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider block mt-1">
                    {st.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
