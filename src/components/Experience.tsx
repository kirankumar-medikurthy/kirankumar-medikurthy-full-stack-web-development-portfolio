import { useState } from "react";
import {
  ArrowUpRight,
  MapPin,
  ChevronDown,
  Workflow,
  Activity,
  Layers3,
  Code2,
  Briefcase,
} from "lucide-react";

type Metric = {
  value: string;
  label: string;
};

type Project = {
  name: string;
  description: string;
  points: string[];
  metrics?: Metric[];
  icon: typeof Workflow;
};

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  website: string;
  description: string;
  projects: Project[];
};

const experiences: ExperienceItem[] = [
  {
    company: "EY",
    role: "Senior Technology Consultant",
    period: "June 2025 — Present",
    location: "Bengaluru, India",
    website: "https://www.ey.com/",
    description:
      "Building internal engineering platforms and developer experience solutions that simplify complex data workflows, automate operations, and improve platform adoption across teams.",
    projects: [
      {
        name: "Datacraft — Airflow Workflow Management Platform",
        icon: Workflow,
        description:
          "Engineered a UI-driven workflow orchestration platform on Apache Airflow, enabling teams to create, schedule, monitor, and manage DAG lifecycles.",
        points: [
          "Built a drag-and-drop DAG builder with JSON schema-driven forms, YAML configuration, and cron scheduling, reducing ETL workflow creation from days to minutes.",
          "Developed DAG housekeeping with team-specific cleanup tracking and automated email notifications.",
          "Created a centralized monitoring dashboard to track platform adoption and usage across teams.",
          "Implemented static URL generation for direct access to specific DAGs in Airflow.",
        ],
        metrics: [
          { value: "300+", label: "Platform users" },
          { value: "10+", label: "Adopting teams" },
          { value: "90+", label: "Daily active users" },
        ],
      },
      {
        name: "Real-Time Streaming Platform",
        icon: Activity,
        description:
          "Developed a configuration-driven streaming platform with a UI-based control plane for pipeline creation, maintenance, transformations, and observability.",
        points: [
          "Enabled creation and management of 80+ datasets across 4 pipelines, onboarding 3+ teams.",
          "Built a Schema Registry UI for source and dataset schema onboarding across merchant, POS, lead generation, and banner recommendation use cases.",
          "Developed an observability interface for alert configuration, custom alarms, parameter updates, and notification recipient routing.",
        ],
        metrics: [
          { value: "80+", label: "Datasets" },
          { value: "4", label: "Pipelines" },
          { value: "40+", label: "Daily users" },
        ],
      },
      {
        name: "Unified DEX Onboarding & Access Management",
        icon: Layers3,
        description:
          "Developed a unified onboarding and access management experience connecting multiple internal data platforms and provisioning workflows.",
        points: [
          "Integrated Datacraft, Console, Frost API, Data APIs, and database, schema, and user provisioning workflows.",
          "Streamlined customer onboarding through dynamic forms and centralized workflows.",
          "Built automated access grants for customer permission provisioning.",
          "Developed dashboards with filtering, status tracking, team-level analytics, and personalized views.",
        ],
        metrics: [
          { value: "3 days → 30 min", label: "Customer onboarding" },
          { value: "3 days → minutes", label: "Access provisioning" },
        ],
      },
      {
        name: "Developer Experience & Platform Tools",
        icon: Code2,
        description:
          "Delivered internal tools that improve engineering support workflows, schema management, and resource visibility.",
        points: [
          "Built a support chatbot interface with predefined query templates, company-based filtering, and client-side caching.",
          "Developed a Schema Manager for bulk submissions, status tracking, and submission history.",
          "Created a centralized Sentry resource management platform for onboarding, configuration, and resource visualization.",
          "Owned frontend delivery from requirements and prototyping through production releases, while mentoring junior engineers.",
        ],
      },
    ],
  },
  {
    company: "Turno",
    role: "Software Engineer",
    period: "June 2024 — June 2025",
    location: "Bengaluru, India",
    website: "https://www.turno.club/",
    description:
      "Built product and operational workflows for used-vehicle financing, focusing on loan processing, credit verification, risk detection, and internal business tools.",
    projects: [
      {
        name: "Loan Processing Platform",
        icon: Briefcase,
        description:
          "Developed loan processing and credit verification workflows to improve approval efficiency and streamline operational processes.",
        points: [
          "Improved First Time Right (FTR) loan approvals by 60%, reducing application rework for credit managers.",
          "Reduced credit API costs by 75% through optimization of the Experian integration.",
          "Built operational dashboards and automated document processing workflows to review, approve, and track loan applications.",
          "Developed a Business Rule Engine dashboard to manage financial parameters and loan configurations.",
        ],
        metrics: [
          { value: "60%", label: "FTR improvement" },
          { value: "75%", label: "Credit API cost reduction" },
        ],
      },
      {
        name: "Early Warning System",
        icon: Activity,
        description:
          "Developed a risk detection system to identify potential EMI defaults using vehicle usage data and customer behavior.",
        points: [
          "Implemented geofencing and behavioral tracking to analyze customer patterns and assess repayment risk.",
          "Automated monthly high-risk reporting to enable proactive recovery actions by operations teams.",
        ],
      },
      {
        name: "Turno Website",
        icon: Code2,
        description:
          "Improved the customer-facing website experience and supported data-driven product decisions.",
        points: [
          "Optimized website performance and page load times to improve user experience and reduce drop-offs.",
          "Integrated analytics tools to track user behavior and support product decisions.",
        ],
      },
    ],
  },
  {
    company: "6thStreet",
    role: "Frontend Engineer",
    period: "February 2022 — May 2024",
    location: "Bengaluru, India",
    website: "https://www.6thstreet.com/",
    description:
      "Contributed to a large-scale e-commerce platform, building customer-facing shopping experiences and internal tools focused on product discovery, engagement, and performance.",
    projects: [
      {
        name: "Shopping Experience & Product Discovery",
        icon: Layers3,
        description:
          "Enhanced the e-commerce shopping journey through interactive product experiences and improved navigation.",
        points: [
          "Enhanced product detail pages with interactive 3× image zoom to improve product discovery and user engagement.",
          "Implemented live shopping functionality to increase real-time customer interaction and drive sales.",
          "Improved mobile shopping through a scalable mega menu navigation system.",
        ],
      },
      {
        name: "Search & Platform Enhancements",
        icon: Workflow,
        description:
          "Improved search performance and developed internal tools to support marketing and product operations.",
        points: [
          "Optimized Algolia search integration by reducing redundant API calls and improving search performance.",
          "Developed an influencer dashboard for campaign management, tracking, and performance monitoring.",
        ],
      },
    ],
  },
];

function ProjectDetails({
  project,
  defaultOpen = false,
}: {
  project: Project;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const Icon = project.icon;

  return (
    <div className="border-b border-white/[0.08] last:border-0">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-5 py-5 text-left"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-indigo-300">
            <Icon size={17} strokeWidth={1.7} />
          </div>

          <span className="text-sm font-medium text-white transition-colors group-hover:text-indigo-300 sm:text-base">
            {project.name}
          </span>
        </div>

        <ChevronDown
          size={18}
          className={`shrink-0 text-slate-500 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="pb-6">
          <p className="mb-5 max-w-3xl text-sm leading-7 text-slate-400">
            {project.description}
          </p>

          {project.metrics && project.metrics.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-x-9 gap-y-5">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{metric.label}</p>
                </div>
              ))}
            </div>
          )}

          <ul className="space-y-3">
            {project.points.map((point, index) => (
              <li
                key={index}
                className="flex gap-3 text-sm leading-7 text-slate-400"
              >
                <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400/80" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#080d19] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-20 max-w-2xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-indigo-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300">
              Career journey
            </span>
          </div>

          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Experience<span className="text-indigo-400">.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
            Building products, engineering platforms, and solving operational
            problems through thoughtful software development.
          </p>
        </div>

        {/* Experience timeline */}
        <div className="relative">
          <div className="absolute bottom-4 left-[7px] top-2 w-px bg-gradient-to-b from-indigo-400/70 via-slate-700/60 to-transparent sm:left-[9px]" />

          <div className="space-y-20">
            {experiences.map((experience, index) => (
              <article
                key={experience.company}
                className="relative grid grid-cols-1 gap-8 pl-9 sm:pl-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14"
              >
                {/* Timeline marker */}
                <div className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-indigo-400/70 bg-[#080d19] sm:h-5 sm:w-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                </div>

                {/* Company details */}
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <p className="mb-3 text-xs font-medium tracking-wide text-indigo-300">
                    0{index + 1} / EXPERIENCE
                  </p>

                  <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {experience.company}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-slate-300">
                    {experience.role}
                  </p>

                  <p className="mt-3 text-sm text-slate-500">
                    {experience.period}
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                    <MapPin size={13} />
                    {experience.location}
                  </div>

                  <a
                    href={experience.website}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-indigo-300"
                  >
                    Company website
                    <ArrowUpRight size={13} />
                  </a>
                </div>

                {/* Project information */}
                <div className="min-w-0">
                  <p className="mb-8 max-w-3xl text-sm leading-8 text-slate-400 sm:text-base">
                    {experience.description}
                  </p>

                  <div className="border-t border-white/10">
                    {experience.projects.map((project, projectIndex) => (
                      <ProjectDetails
                        key={project.name}
                        project={project}
                        defaultOpen={index === 0 && projectIndex === 0}
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Closing section */}
        <div className="mt-20 border-t border-white/10 pt-8">
          <p className="max-w-xl text-sm leading-7 text-slate-500">
            Focused on building reliable software, improving engineering
            workflows, and delivering measurable product impact.
          </p>
        </div>
      </div>
    </section>
  );
}
