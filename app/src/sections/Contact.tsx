import { useEffect, useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

export function Contact() {
  const { ref: titleRef, isVisible: titleVisible } =
    useScrollAnimation<HTMLHeadingElement>();
  const { ref: infoRef, isVisible: infoVisible } =
    useScrollAnimation<HTMLDivElement>();
  const { ref: formRef, isVisible: formVisible } =
    useScrollAnimation<HTMLDivElement>();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 bg-dark overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-coral/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-coral/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5">
        {/* Section Title */}
        <h2
          ref={titleRef}
          className={`text-3xl sm:text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white mb-4 
                     transition-all duration-1000 ${
                       titleVisible
                         ? "opacity-100 translate-x-0"
                         : "opacity-0 -translate-x-12"
                     }`}
        >
          Let's Work Together
        </h2>

        <p
          className={`text-lg text-[#ccc]/70 max-w-xl mb-16 transition-all duration-1000 ${
            titleVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "0.2s" }}
        >
          Have a project in mind? I'd love to hear about it. Drop me a message
          and let's create something amazing.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Contact Info */}
          <div
            ref={infoRef}
            className={`transition-all duration-1000 ${
              infoVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="space-y-8 mb-12">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl bg-coral/10 flex items-center justify-center
                              flex-shrink-0"
                >
                  <Mail className="w-5 h-5 text-coral" />
                </div>
                <div>
                  <div className="text-sm text-[#ccc]/50 mb-1">Email</div>
                  <a
                    href="mailto:hasibrana.dev@gmail.com"
                    className="text-white hover:text-coral transition-colors duration-300"
                  >
                    hasibrana.dev@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl bg-coral/10 flex items-center justify-center
                              flex-shrink-0"
                >
                  <MapPin className="w-5 h-5 text-coral" />
                </div>
                <div>
                  <div className="text-sm text-[#ccc]/50 mb-1">Location</div>
                  <div className="text-white">San Francisco, CA</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <div className="text-sm text-[#ccc]/50 mb-4">Connect with me</div>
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
                    aria-label={label}
                    className="w-12 h-12 flex items-center justify-center rounded-xl 
                             glass text-[#ccc]
                             transition-all duration-300 hover:text-coral 
                             hover:border-coral/40 hover:scale-110 hover:shadow-[0_8px_40px_rgba(255,90,101,0.15)]"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Card */}
            <div className="mt-12 p-6 glass rounded-2xl transition-all duration-300 hover:border-coral/30 hover:shadow-[0_8px_40px_rgba(255,90,101,0.1)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="text-white font-medium">
                  Available for new projects
                </span>
              </div>
              <p className="text-sm text-[#ccc]/60">
                I'm currently open to freelance opportunities and full-time
                positions. Let's discuss how I can help bring your ideas to
                life.
              </p>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div
            ref={formRef}
            className={`transition-all duration-1000 ${
              formVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            {/* Offline Status */}
            {isOffline && (
              <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <div>
                    <p className="text-yellow-500 font-medium">
                      You're offline
                    </p>
                    <p className="text-sm text-yellow-500/70">
                      Your message will be sent automatically when you're back
                      online.
                    </p>
                  </div>
                </div>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-[#ccc]/70 mb-2"
                >
                  Your Name
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="glass text-white placeholder:text-[#ccc]/30
                           focus:border-coral focus:ring-coral/20 h-12 transition-all duration-300"
                />
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-[#ccc]/70 mb-2"
                >
                  Your Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="glass text-white placeholder:text-[#ccc]/30
                           focus:border-coral focus:ring-coral/20 h-12 transition-all duration-300"
                />
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-[#ccc]/70 mb-2"
                >
                  Your Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  autoComplete="off"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={6}
                  className="glass text-white placeholder:text-[#ccc]/30
                           focus:border-coral focus:ring-coral/20 resize-none transition-all duration-300"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitted}
                className={`w-full h-14 text-base font-medium rounded-lg transition-all duration-300 ${
                  isSubmitted
                    ? "bg-green-500 hover:bg-green-500"
                    : "bg-coral hover:bg-coral-light hover:shadow-glow"
                }`}
              >
                {isSubmitted ? (
                  <span className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Message Sent!
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Send className="w-5 h-5" />
                    Send Message
                  </span>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
