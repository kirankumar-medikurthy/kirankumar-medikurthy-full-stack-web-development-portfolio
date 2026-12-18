import React from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  Code2,
} from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/kirankumar-medikurthy",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/kirankumar-medikurthy",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:kirankumarmedikurthy@gmail.com",
      label: "Email",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-800/70 bg-[#080d1a] text-slate-300">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 py-14 md:grid-cols-12 md:gap-8 lg:py-16">
          {/* Brand */}
          <div className="md:col-span-5 lg:col-span-6">
            <a
              href="#home"
              aria-label="Back to homepage"
              className="group inline-flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400 transition-colors group-hover:bg-indigo-500/20">
                <Code2 size={21} strokeWidth={1.8} />
              </div>

              <span className="text-lg font-semibold tracking-tight text-white">
                Kiran Kumar Medikurthy
              </span>
            </a>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
              Building thoughtful digital experiences and scalable software
              solutions through clean architecture, engineering discipline, and
              continuous learning.
            </p>

            <div className="mt-7 flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>

              <span className="text-xs font-medium tracking-wide text-slate-400">
                Open to new opportunities
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 lg:col-span-2">
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Explore
            </h3>

            <nav aria-label="Footer navigation">
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="inline-flex items-center text-sm text-slate-400 transition-colors duration-200 hover:translate-x-1 hover:text-indigo-400"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 lg:col-span-4">
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Get in touch
            </h3>

            <div className="space-y-5">
              <a
                href="mailto:kirankumarmedikurthy@gmail.com"
                className="group flex items-start gap-3"
              >
                <Mail
                  size={17}
                  className="mt-0.5 shrink-0 text-slate-500 transition-colors group-hover:text-indigo-400"
                />

                <span className="break-all text-sm text-slate-400 transition-colors group-hover:text-white">
                  kirankumarmedikurthy@gmail.com
                </span>

                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-slate-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-400"
                />
              </a>

              <a
                href="tel:+916300864688"
                className="group flex items-center gap-3"
              >
                <span className="text-sm text-slate-500">Phone</span>
                <span className="text-sm text-slate-400 transition-colors group-hover:text-white">
                  +91 6300864688
                </span>
              </a>

              <p className="text-sm text-slate-500">Bengaluru, India</p>
            </div>

            {/* Social links */}
            <div className="mt-8 flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 transition-all duration-200 hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-indigo-400"
                >
                  <Icon size={18} strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 border-t border-slate-800/70 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-slate-500">
            © {currentYear} Kiran Kumar Medikurthy. All rights reserved.
          </p>

          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <span className="text-xs text-slate-500">
              Designed & built with care.
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="group inline-flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-xs font-medium text-slate-400 transition-all duration-200 hover:border-indigo-400/40 hover:text-white"
            >
              Back to top
              <ArrowUp
                size={14}
                className="transition-transform duration-200 group-hover:-translate-y-1"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
