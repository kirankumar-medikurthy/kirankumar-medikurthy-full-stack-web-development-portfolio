import React from "react";
import {
  Code2,
  Server,
  Database,
  Cloud,
  Workflow,
  GitBranch,
  Layers3,
  Zap,
  type LucideIcon,
} from "lucide-react";

type SkillGroup = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  skills: string[];
};

type EngineeringFocus = {
  number: string;
  title: string;
  description: string;
};

const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    description: "Building modern, responsive product experiences.",
    icon: Code2,
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "HTML5",
      "CSS3",
      "SCSS",
      "Material UI",
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    description: "Developing application services and API integrations.",
    icon: Server,
    skills: ["Java", "Spring Boot", "REST APIs", "Python"],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Working with relational and NoSQL data systems.",
    icon: Database,
    skills: ["MySQL", "MongoDB", "Amazon RDS", "Amazon DynamoDB"],
  },
  {
    id: "cloud",
    title: "Cloud & AWS",
    description: "Building and working with cloud-based infrastructure.",
    icon: Cloud,
    skills: [
      "Amazon S3",
      "AWS Lambda",
      "Amazon CloudWatch",
      "AWS Step Functions",
    ],
  },
  {
    id: "workflow",
    title: "Workflow & Data Engineering",
    description: "Orchestrating workflows and configurable data pipelines.",
    icon: Workflow,
    skills: [
      "Apache Airflow",
      "DAG Orchestration",
      "Cron Scheduling",
      "YAML Configuration",
      "JSON Schema",
      "Real-Time Streaming",
    ],
  },
  {
    id: "tools",
    title: "DevOps & Developer Tools",
    description: "Tools for development, deployment, and collaboration.",
    icon: GitBranch,
    skills: ["Docker", "Kubernetes", "Git", "Postman", "Vercel"],
  },
];

const engineeringFocus: EngineeringFocus[] = [
  {
    number: "01",
    title: "Product Engineering",
    description:
      "Creating intuitive interfaces and scalable product experiences with a focus on usability, performance, and maintainability.",
  },
  {
    number: "02",
    title: "Platform Engineering",
    description:
      "Building internal engineering platforms that simplify complex operations, improve developer workflows, and support teams.",
  },
  {
    number: "03",
    title: "Workflow Automation",
    description:
      "Designing configurable workflows, orchestration interfaces, and automation solutions that reduce manual effort.",
  },
];

const programmingLanguages = ["Java", "JavaScript", "TypeScript", "Python"];

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-[#080d19] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section introduction */}
        <div className="mb-16 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-indigo-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
              Technical capabilities
            </span>
          </div>

          <h2
            id="skills-heading"
            className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Skills & Expertise
            <span className="text-indigo-400">.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
            A combination of frontend engineering, backend development, cloud
            technologies, and platform engineering experience.
          </p>
        </div>

        {/* Technical profile */}
        <div className="grid gap-14 lg:grid-cols-[0.75fr_1.5fr] lg:gap-20">
          {/* Left column */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border-t border-white/10 pt-6">
              <div className="mb-8 flex items-center gap-3">
                <Layers3
                  size={19}
                  strokeWidth={1.6}
                  className="text-indigo-300"
                />
                <h3 className="text-lg font-semibold text-white">
                  Core foundations
                </h3>
              </div>

              <p className="mb-5 text-sm leading-7 text-slate-400">
                Programming languages I work with across frontend, backend, and
                application development.
              </p>

              <div className="flex flex-wrap gap-2">
                {programmingLanguages.map((language) => (
                  <span
                    key={language}
                    className="rounded-md border border-white/10 bg-white/[0.035] px-3 py-2 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-indigo-400/50 hover:text-indigo-300"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-6">
              <div className="mb-4 flex items-center gap-3">
                <Zap size={18} strokeWidth={1.6} className="text-indigo-300" />
                <h3 className="text-lg font-semibold text-white">
                  Engineering approach
                </h3>
              </div>

              <p className="text-sm leading-7 text-slate-400">
                Focused on maintainable architecture, thoughtful user
                experiences, performance optimization, and building solutions
                around real engineering and business problems.
              </p>
            </div>
          </aside>

          {/* Right column: Technical skills */}
          <div className="min-w-0">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                Technical toolkit
              </h3>

              <span className="text-xs tracking-wide text-slate-500">
                06 SPECIALIZATIONS
              </span>
            </div>

            <div className="border-t border-white/10">
              {skillGroups.map((group, index) => {
                const Icon = group.icon;

                return (
                  <article
                    key={group.id}
                    className="group grid gap-4 border-b border-white/10 py-7 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-8"
                  >
                    {/* Category */}
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 text-indigo-300 transition-transform duration-200 group-hover:translate-x-1">
                        <Icon size={19} strokeWidth={1.6} />
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-slate-100">
                          {group.title}
                        </h4>

                        <p className="mt-2 text-xs leading-6 text-slate-500">
                          {group.description}
                        </p>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap content-start gap-x-3 gap-y-3 sm:pt-0.5">
                      {group.skills.map((skill, skillIndex) => (
                        <React.Fragment key={skill}>
                          <span className="text-sm text-slate-300 transition-colors duration-200 hover:text-indigo-300">
                            {skill}
                          </span>

                          {skillIndex < group.skills.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="text-xs text-slate-700"
                            >
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Engineering strengths */}
        <div className="mt-24 border-t border-white/10 pt-10">
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-indigo-300">
              Beyond the tech stack
            </p>

            <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              How I approach engineering
            </h3>
          </div>

          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {engineeringFocus.map((focus) => (
              <article key={focus.number} className="group">
                <span className="text-sm font-medium tabular-nums text-indigo-400">
                  {focus.number}
                </span>

                <h4 className="mt-4 text-lg font-semibold text-white transition-colors duration-200 group-hover:text-indigo-300">
                  {focus.title}
                </h4>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {focus.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Closing statement */}
        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-7 text-slate-500">
            Technology is a tool. Building reliable, useful, and maintainable
            software is the goal.
          </p>

          <span className="shrink-0 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
            Learn · Build · Improve
          </span>
        </div>
      </div>
    </section>
  );
};

export default Skills;
