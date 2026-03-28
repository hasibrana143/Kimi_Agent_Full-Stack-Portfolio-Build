import { Github, Linkedin, Twitter, Heart } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-dark-light py-16 overflow-hidden border-t border-dark-lighter">
      <div className="max-w-[1440px] mx-auto px-5">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Tagline */}
          <div>
            <div className="text-3xl font-bold text-white mb-3">AC</div>
            <p className="text-[#ccc]/70 leading-relaxed">
              Building digital experiences that make a difference. Let's create
              something amazing together.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-[#ccc]/70 hover:text-coral transition-colors duration-300"
                    aria-label={`Navigate to ${link.label} section`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
            <div className="flex gap-4">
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
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${label} profile`}
                  className="w-10 h-10 flex items-center justify-center rounded-lg 
                           bg-dark-lighter text-white
                           transition-all duration-300 hover:bg-coral hover:scale-110"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-lighter pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[#ccc]/60 text-sm">
              © {new Date().getFullYear()} Hasib Rana. All rights reserved.
            </p>
            <p className="text-[#ccc]/60 text-sm flex items-center gap-1">
              Made with{" "}
              <Heart
                className="w-4 h-4 text-coral fill-coral"
                aria-hidden="true"
              />{" "}
              using React & Tailwind
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
