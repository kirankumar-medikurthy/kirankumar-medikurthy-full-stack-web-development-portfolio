import React, { useState } from "react";
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  ChevronDown,
  Layers3,
} from "lucide-react";

import fassosProjectImage from "../assests/project-images/fassos-project-images/portfolio1.jpg";
import NutrifyProjectImage from "../assests/project-images/nutrify-project-images/Nutrify.png";

interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  category: string;
  type: string;
  technologies: string[];
  features: string[];
  githubLink: string;
  demoLink: string;
}

const projects: Project[] = [
  {
    id: "fassos",
    number: "01",
    title: "Faaso's",
    subtitle: "Food Ordering & Delivery Platform",
    description:
      "A food ordering web application designed to simplify restaurant discovery and online ordering. Built an intuitive shopping experience with authentication, product discovery, cart management, and payment workflows.",
    image: fassosProjectImage,
    category: "Food & Commerce",
    type: "Personal Project",
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3"],
    features: [
      "Social sign-in and user authentication",
      "Categorized product discovery with offers",
      "Shopping cart and payment gateway integration",
      "Address management and navigation",
    ],
    githubLink:
      "https://github.com/kirankumar-medikurthy/fasso_s-project-Unit-3-",
    demoLink: "https://fassos-clone.vercel.app/",
  },
  {
    id: "nutrify",
    number: "02",
    title: "Nutrify",
    subtitle: "Nutrition & Healthcare E-commerce Platform",
    description:
      "A healthcare-focused e-commerce application centered around the Nutricon instrument. The platform provides product information, nutrition deficiency test details, and an online purchasing experience.",
    image: NutrifyProjectImage,
    category: "Healthcare & E-commerce",
    type: "Full-Stack Project",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "CSS3",
    ],
    features: [
      "User authentication and authorization",
      "Nutricon product information and details",
      "Nutrition deficiency test information",
      "Product purchasing and payment workflows",
    ],
    githubLink:
      "https://github.com/kirankumar-medikurthy/Nutrify-Unit-4-Project-",
    demoLink: "https://nutrifyunit4.vercel.app/",
  },
];

const Projects: React.FC = () => {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const toggleProject = (projectId: string): void => {
    setExpandedProject((current) => (current === projectId ? null : projectId));
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-slate-900/30 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-indigo-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Selected work
              </span>
            </div>

            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Projects<span className="text-indigo-400">.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
              A collection of applications I've built, exploring product
              engineering, full-stack development, and user-centric experiences.
            </p>
          </div>

          <a
            href="https://github.com/kirankumar-medikurthy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 border-b border-slate-700 pb-2 text-sm font-medium text-slate-300 transition-colors hover:border-indigo-400 hover:text-indigo-300"
          >
            Explore GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Projects */}
        <div className="space-y-20 lg:space-y-28">
          {projects.map((project, index) => {
            const isExpanded = expandedProject === project.id;

            return (
              <article
                key={project.id}
                className="group grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12"
              >
                {/* Project Preview */}
                <div
                  className={`relative lg:col-span-7 ${
                    index % 2 !== 0 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="relative overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900 shadow-2xl shadow-black/20">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={project.image}
                        alt={`${project.title} project preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

                      <div className="absolute left-5 top-5">
                        <span className="rounded-full border border-white/15 bg-slate-950/75 px-4 py-2 text-xs font-medium text-slate-200 backdrop-blur-md">
                          {project.category}
                        </span>
                      </div>

                      <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-white backdrop-blur-md transition-all duration-300 group-hover:border-indigo-400 group-hover:bg-indigo-600">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                  </div>

                  {/* Background Accent */}
                  <div className="pointer-events-none absolute -bottom-5 -right-5 -z-10 h-32 w-32 rounded-full bg-indigo-600/10 blur-3xl" />
                </div>

                {/* Project Information */}
                <div
                  className={`lg:col-span-5 ${
                    index % 2 !== 0 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="font-mono text-sm font-medium text-indigo-400">
                      {project.number}
                    </span>

                    <span className="h-px w-10 bg-slate-700" />

                    <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      {project.type}
                    </span>
                  </div>

                  <h3 className="text-3xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-indigo-300 sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-indigo-300/90 sm:text-base">
                    {project.subtitle}
                  </p>

                  <p className="mt-6 text-sm leading-8 text-slate-400 sm:text-base">
                    {project.description}
                  </p>

                  {/* Technology Stack */}
                  <div className="mt-7">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                      Built with
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-md border border-slate-700/60 bg-slate-800/50 px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-indigo-500/50 hover:text-white"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Features */}
                  <div className="mt-7 border-t border-slate-800">
                    <button
                      type="button"
                      onClick={() => toggleProject(project.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`${project.id}-features`}
                      className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-slate-300 transition-colors hover:text-indigo-300"
                    >
                      <span className="flex items-center gap-2">
                        <Layers3 size={16} />
                        Key capabilities
                      </span>

                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <ul
                        id={`${project.id}-features`}
                        className="space-y-3 pb-5"
                      >
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Project Links */}
                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950"
                    >
                      <ExternalLink size={16} />
                      Live Preview
                    </a>

                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-white"
                    >
                      <Github size={18} />
                      Source Code
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Closing CTA */}
        <div className="mt-24 border-t border-slate-800 pt-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Interested in how I build?
              </h3>

              <p className="mt-2 text-sm leading-7 text-slate-400">
                Explore more of my code, experiments, and engineering work.
              </p>
            </div>

            <a
              href="https://github.com/kirankumar-medikurthy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-indigo-300 transition-colors hover:text-indigo-200"
            >
              <Github size={18} />
              More on GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
