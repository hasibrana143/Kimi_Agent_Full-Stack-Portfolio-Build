import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Mail, ChevronDown } from "lucide-react";

const techIcons = [
  { name: "React", x: 80, y: 20, delay: 0 },
  { name: "Node", x: 85, y: 50, delay: 0.5 },
  { name: "TypeScript", x: 75, y: 80, delay: 1 },
  { name: "Python", x: 90, y: 35, delay: 1.5 },
];

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-dark noise"
    >
      {/* Dot Grid Background */}
      <div className="absolute inset-0 dot-grid opacity-30" />
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark to-dark-lighter opacity-50" />

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {techIcons.map((icon, index) => (
          <div
            key={icon.name}
            className={`absolute text-xs font-medium text-coral/40 bg-dark-light/50 
                       px-3 py-1.5 rounded-full border border-coral/20
                       transition-all duration-1000 ${
                         isLoaded ? "opacity-100" : "opacity-0"
                       }`}
            style={{
              left: `${icon.x}%`,
              top: `${icon.y}%`,
              transitionDelay: `${icon.delay + 1}s`,
              animationName: isLoaded ? "float" : "none",
              animationDuration: isLoaded ? `${4 + index}s` : "0s",
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
              animationDelay: `${icon.delay}s`,
            }}
          >
            {icon.name}
          </div>
        ))}
      </div>

      {/* Glow Effect */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] 
                   bg-coral/5 rounded-full blur-[150px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            {/* Name */}
            <h1
              className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold 
                         text-gradient mb-4 transition-all duration-1000 ${
                           isLoaded
                             ? "opacity-100 translate-y-0"
                             : "opacity-0 translate-y-8"
                         }`}
              style={{ transitionDelay: "0.2s", fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Hasib Rana
            </h1>

            {/* Title */}
            <h2
              className={`text-2xl sm:text-3xl lg:text-4xl font-medium 
                         text-coral mb-6 transition-all duration-1000 ${
                           isLoaded
                             ? "opacity-100 translate-y-0"
                             : "opacity-0 translate-y-8"
                         }`}
              style={{ transitionDelay: "0.4s" }}
            >
              Full Stack Developer
            </h2>

            {/* Tagline */}
            <p
              className={`text-lg sm:text-xl text-white/80 mb-4 transition-all duration-1000 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "0.6s" }}
            >
              Building digital experiences that matter
            </p>

            {/* Description */}
            <p
              className={`text-base text-[#ccc]/70 max-w-lg mb-8 leading-relaxed 
                         transition-all duration-1000 ${
                           isLoaded
                             ? "opacity-100 translate-y-0"
                             : "opacity-0 translate-y-8"
                         }`}
              style={{ transitionDelay: "0.8s" }}
            >
              I craft scalable web applications with modern technologies.
              Passionate about clean code, user experience, and solving complex
              problems.
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 mb-10 transition-all duration-1000 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "1s" }}
            >
              <Button
                onClick={() => scrollToSection("projects")}
                className="bg-coral hover:bg-coral-light text-white px-8 py-6 text-base 
                          rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-glow"
              >
                View My Work
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="border-coral text-coral hover:bg-coral/10 px-8 py-6 text-base 
                          rounded-lg transition-all duration-300 hover:scale-105"
              >
                Get In Touch
              </Button>
            </div>

            {/* Social Links */}
            <div
              className={`flex gap-4 transition-all duration-1000 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "1.2s" }}
            >
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                {
                  icon: Linkedin,
                  href: "https://linkedin.com",
                  label: "LinkedIn",
                },
                {
                  icon: Twitter,
                  href: "https://twitter.com",
                  label: "Twitter",
                },
                {
                  icon: Mail,
                  href: "mailto:hasibrana.dev@gmail.com",
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 flex items-center justify-center rounded-xl 
                           glass text-[#ccc]
                           transition-all duration-300 hover:text-coral 
                           hover:border-coral/40 hover:scale-110 hover:shadow-[0_0_20px_rgba(255,90,101,0.3)]"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Content - Avatar */}
          <div
            className={`order-1 lg:order-2 flex justify-center lg:justify-end 
                       transition-all duration-1000 ${
                         isLoaded
                           ? "opacity-100 translate-x-0"
                           : "opacity-0 translate-x-12"
                       }`}
            style={{ transitionDelay: "0.5s" }}
          >
            <div className="relative">
              {/* Avatar Glow */}
              <div
                className="absolute inset-0 bg-coral/20 rounded-full blur-[60px] 
                           scale-110 animate-pulse-glow"
              />

              {/* Avatar Image */}
              <div
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 
                            rounded-full overflow-hidden border-2 border-coral/30
                            shadow-glow-lg"
              >
                <img
                  src="/images/hero-avatar.png"
                  alt="Hasib Rana - Full Stack Developer"
                  className="w-full h-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              {/* Floating Badge */}
              <div
                className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 shadow-lg animate-float"
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-white font-medium">
                    Available for work
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 
                   transition-all duration-1000 ${
                     isLoaded ? "opacity-100" : "opacity-0"
                   }`}
        style={{ transitionDelay: "1.5s" }}
      >
        <button
          onClick={() => scrollToSection("about")}
          className="flex flex-col items-center gap-2 text-[#ccc]/50 
                    hover:text-coral transition-colors duration-300"
          aria-label="Scroll to about section"
        >
          <span className="text-sm">Scroll Down</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
