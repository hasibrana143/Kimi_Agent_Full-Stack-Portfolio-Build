import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { TechIcon } from "@/components/TechIcon";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "React", color: "#61DAFB", category: "Frontend" },
  { name: "TypeScript", color: "#3178C6", category: "Language" },
  { name: "Node.js", color: "#339933", category: "Backend" },
  { name: "Python", color: "#3776AB", category: "Language" },
  { name: "PostgreSQL", color: "#4169E1", category: "Database" },
  { name: "MongoDB", color: "#47A248", category: "Database" },
  { name: "AWS", color: "#FF9900", category: "Cloud" },
  { name: "Docker", color: "#2496ED", category: "DevOps" },
  { name: "GraphQL", color: "#E10098", category: "API" },
  { name: "Next.js", color: "#ffffff", category: "Frontend" },
];

export function About() {
  const { ref: titleRef, isVisible: titleVisible } =
    useScrollAnimation<HTMLHeadingElement>();
  const { ref: contentRef, isVisible: contentVisible } =
    useScrollAnimation<HTMLDivElement>();
  const { ref: imageRef, isVisible: imageVisible } =
    useScrollAnimation<HTMLDivElement>();
  const skillsGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (skillsGridRef.current) {
      const children = skillsGridRef.current.children;
      gsap.fromTo(children, 
        { 
          opacity: 0, 
          y: 40,
          scale: 0.9
        }, 
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: skillsGridRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, []);

  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-coral/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5">
        {/* Section Title */}
        <h2
          ref={titleRef}
          className={`text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white mb-16 
                     transition-all duration-1000 ${
                       titleVisible
                         ? "opacity-100 translate-x-0"
                         : "opacity-0 -translate-x-12"
                     }`}
        >
          About Me
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          {/* Left - Image */}
          <div
            ref={imageRef}
            className={`relative transition-all duration-1000 ${
              imageVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden">
              {/* Image Glow */}
              <div className="absolute inset-0 bg-coral/10 rounded-2xl blur-[40px]" />

              <img
                src="/images/about-illustration.png"
                alt="Developer workspace"
                className="relative w-full aspect-[4/3] object-cover rounded-2xl 
                         border border-dark-lighter"
                loading="lazy"
              />
            </div>

            {/* Stats Card */}
            <div
              className="absolute -bottom-6 -right-6 bg-dark-light border border-dark-lighter 
                          rounded-xl p-6 shadow-xl"
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-coral mb-1">5+</div>
                  <div className="text-sm text-[#ccc]/60">Years Exp.</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-coral mb-1">50+</div>
                  <div className="text-sm text-[#ccc]/60">Projects</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div
            ref={contentRef}
            className={`transition-all duration-1000 ${
              contentVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <h3 className="text-2xl lg:text-3xl font-medium text-white mb-6">
              Passionate about building{" "}
              <span className="text-coral">scalable solutions</span>
            </h3>

            <div className="space-y-4 text-[#ccc]/70 leading-relaxed">
              <p>
                I'm a full stack developer with 5+ years of experience building
                web applications that solve real-world problems. I specialize in
                React, Node.js, and cloud technologies.
              </p>
              <p>
                My journey in software development started with a curiosity
                about how things work on the internet. That curiosity evolved
                into a passion for creating elegant, efficient, and
                user-friendly applications.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open source projects, or sharing knowledge with
                the developer community. I believe in continuous learning and
                staying up-to-date with the latest industry trends.
              </p>
            </div>

            {/* Quick Info */}
            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <div className="text-sm text-[#ccc]/50 mb-1">Location</div>
                <div className="text-white font-medium">San Francisco, CA</div>
              </div>
              <div>
                <div className="text-sm text-[#ccc]/50 mb-1">Email</div>
                <div className="text-white font-medium">
                  hasibrana.dev@gmail.com
                </div>
              </div>
              <div>
                <div className="text-sm text-[#ccc]/50 mb-1">Availability</div>
                <div className="text-coral font-medium">Open to work</div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div>
          <h3
            className="text-xl font-medium text-white mb-8"
          >
            Technologies I Work With
          </h3>

          <div 
            ref={skillsGridRef}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="group glass rounded-xl p-5
                          transition-all duration-500 hover:border-coral/40 hover:scale-105
                          hover:shadow-[0_8px_40px_rgba(255,90,101,0.15)] overflow-hidden relative"
              >
                {/* Brand Color Glow on Hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: skill.color }}
                />
                
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  <TechIcon name={skill.name} color={skill.color} />
                </div>
                <div className="text-white font-medium mb-1">{skill.name}</div>
                <div className="text-xs text-[#ccc]/50">{skill.category}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
