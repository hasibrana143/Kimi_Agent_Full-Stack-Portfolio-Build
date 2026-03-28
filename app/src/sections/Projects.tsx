import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ExternalLink, Github } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-featured online store with real-time inventory, payment processing, and admin dashboard.',
    image: '/images/project-ecommerce.png',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates and team collaboration features.',
    image: '/images/project-taskapp.png',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Socket.io'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'AI Content Generator',
    description: 'AI-powered platform for generating marketing copy, blog posts, and social media content.',
    image: '/images/project-ai.png',
    tech: ['Python', 'OpenAI', 'FastAPI', 'React'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Social Media Analytics',
    description: 'Dashboard for tracking social media metrics, engagement, and audience growth across platforms.',
    image: '/images/project-analytics.png',
    tech: ['Vue.js', 'Django', 'Redis', 'Chart.js'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Video Streaming Service',
    description: 'Netflix-like streaming platform with video upload, transcoding, and playback capabilities.',
    image: '/images/project-streaming.png',
    tech: ['React', 'AWS', 'FFmpeg', 'GraphQL'],
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Real Estate Marketplace',
    description: 'Property listing platform with search, filtering, map integration, and virtual tours.',
    image: '/images/project-realestate.png',
    tech: ['Next.js', 'Prisma', 'Google Maps', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
  },
];

export function Projects() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation<HTMLDivElement>();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gridRef.current) {
      const cards = gridRef.current.children;
      gsap.fromTo(cards, 
        { 
          opacity: 0, 
          y: 50,
          scale: 0.95
        }, 
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

  return (
    <section id="projects" className="relative py-24 lg:py-32 bg-dark overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-coral/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5">
        {/* Section Header */}
        <div
          ref={titleRef}
          className={`flex flex-col sm:flex-row sm:items-end sm:justify-between 
                     gap-4 mb-16 transition-all duration-1000 ${
                       titleVisible 
                         ? 'opacity-100 translate-x-0' 
                         : 'opacity-0 -translate-x-12'
                     }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white">
            Featured Projects
          </h2>
          <a
            href="#"
            className="text-coral hover:text-coral-light transition-colors duration-300 
                     flex items-center gap-2 group"
          >
            View All Projects
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 
                                   transition-transform duration-300" />
          </a>
        </div>

        {/* Projects Grid */}
        <div
          ref={gridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group relative glass rounded-2xl overflow-hidden transition-all duration-500 hover:border-coral/40 hover:-translate-y-2 hover:shadow-[0_8px_40px_rgba(255,90,101,0.15)]"
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden z-10">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" style={{ animation: 'shimmer 2s infinite' }} />
              </div>
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 
                           group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent 
                              opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Links */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 
                              transition-opacity duration-300">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View GitHub repository"
                    className="w-10 h-10 flex items-center justify-center rounded-lg 
                             bg-dark/80 backdrop-blur-sm text-white
                             hover:bg-coral transition-colors duration-300"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View live demo"
                    className="w-10 h-10 flex items-center justify-center rounded-lg 
                             bg-dark/80 backdrop-blur-sm text-white
                             hover:bg-coral transition-colors duration-300"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-medium text-white mb-2 
                             group-hover:text-coral transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-[#ccc]/70 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium text-coral/80 
                               bg-coral/10 rounded-full border border-coral/20
                               hover:bg-coral/20 hover:border-coral/40 
                               transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
