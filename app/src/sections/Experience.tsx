import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'Senior Full Stack Developer',
    company: 'TechCorp Inc.',
    period: '2022 - Present',
    description: 'Leading development of microservices architecture, mentoring junior developers, and implementing CI/CD pipelines. Improved system performance by 40% and reduced deployment time by 60%.',
    highlights: ['Microservices', 'Team Leadership', 'DevOps'],
  },
  {
    role: 'Full Stack Developer',
    company: 'StartupXYZ',
    period: '2020 - 2022',
    description: 'Built scalable web applications from scratch, implemented real-time features using WebSockets, and optimized database performance. Grew the platform to 100K+ users.',
    highlights: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    role: 'Junior Developer',
    company: 'Digital Agency',
    period: '2019 - 2020',
    description: 'Developed responsive websites for various clients, integrated third-party APIs, and collaborated with design teams to deliver pixel-perfect implementations.',
    highlights: ['JavaScript', 'CSS', 'API Integration'],
  },
];

export function Experience() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation<HTMLHeadingElement>();
  const { ref: timelineRef, isVisible: timelineVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="experience" className="relative py-24 lg:py-32 bg-dark overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                    w-[800px] h-[800px] bg-coral/3 rounded-full blur-[200px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5">
        {/* Section Title */}
        <h2
          ref={titleRef}
          className={`text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white mb-16 
                     transition-all duration-1000 ${
                       titleVisible 
                         ? 'opacity-100 translate-x-0' 
                         : 'opacity-0 -translate-x-12'
                     }`}
        >
          Work Experience
        </h2>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-dark-lighter 
                        md:-translate-x-1/2 hidden md:block" />

          {/* Mobile Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-dark-lighter md:hidden" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className={`relative transition-all duration-1000 ${
                  timelineVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className={`grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 0 ? '' : 'md:direction-rtl'
                }`}>
                  {/* Content */}
                  <div className={`${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:col-start-2'}`}>
                    <div className="glass rounded-2xl p-6 lg:p-8
                                  hover:border-coral/40 transition-all duration-500
                                  hover:shadow-[0_8px_40px_rgba(255,90,101,0.15)] group ml-14 md:ml-0 relative overflow-hidden">
                      {/* Shimmer Effect */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden z-0">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" style={{ animation: 'shimmer 2s infinite' }} />
                      </div>
                      
                      {/* Header */}
                      <div className={`relative z-10 flex items-start gap-4 mb-4 ${
                        index % 2 === 0 ? 'md:flex-row-reverse' : ''
                      }`}>
                        <div className="w-12 h-12 rounded-xl bg-coral/10 flex items-center justify-center
                                      group-hover:bg-coral/20 transition-colors duration-300">
                          <Briefcase className="w-6 h-6 text-coral" />
                        </div>
                        <div className={`${index % 2 === 0 ? 'md:text-right' : ''}`}>
                          <h3 className="text-xl font-medium text-white mb-1">
                            {exp.role}
                          </h3>
                          <div className="text-coral font-medium">{exp.company}</div>
                        </div>
                      </div>

                      {/* Period */}
                      <div className={`flex items-center gap-2 text-sm text-[#ccc]/50 mb-4 ${
                        index % 2 === 0 ? 'md:justify-end' : ''
                      }`}>
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>

                      {/* Description */}
                      <p className="text-[#ccc]/70 leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      <div className={`flex flex-wrap gap-2 ${
                        index % 2 === 0 ? 'md:justify-end' : ''
                      }`}>
                        {exp.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 text-xs font-medium text-coral/80 
                                     bg-coral/10 rounded-full border border-coral/20"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className={`hidden md:flex justify-center ${
                    index % 2 === 0 ? 'md:col-start-2 md:justify-start' : 'md:col-start-1 md:justify-end md:row-start-1'
                  }`}>
                    <div className="w-4 h-4 rounded-full bg-coral border-4 border-dark 
                                  shadow-glow relative z-10" />
                  </div>
                </div>

                {/* Mobile Timeline Dot */}
                <div className="absolute left-6 top-8 -translate-x-1/2 w-4 h-4 rounded-full 
                              bg-coral border-4 border-dark shadow-glow md:hidden" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
