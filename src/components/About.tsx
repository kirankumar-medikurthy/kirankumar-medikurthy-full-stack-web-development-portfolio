import React from "react";
import {
  ArrowUpRight,
  GraduationCap,
  Lightbulb,
  Layers3,
  Target,
} from "lucide-react";

const About: React.FC = () => {
  const principles = [
    {
      number: "01",
      icon: Lightbulb,
      title: "Problem first",
      description:
        "Understand the problem, challenge assumptions and choose the simplest effective solution.",
    },
    {
      number: "02",
      icon: Layers3,
      title: "Engineering for scale",
      description:
        "Build systems with reliability, maintainability and performance at their core.",
    },
    {
      number: "03",
      icon: Target,
      title: "Impact over output",
      description:
        "Measure success through meaningful improvements to products, people and businesses.",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080D1A] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Section Label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="text-xs font-semibold tracking-[0.25em] text-indigo-400">
            01 / ABOUT
          </span>
          <span className="h-px w-16 bg-slate-700" />
          <span className="text-xs tracking-widest text-slate-500">
            THE ENGINEER BEHIND THE CODE
          </span>
        </div>

        {/* Introduction */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Headline */}
          <div className="lg:col-span-6">
            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
              I build technology
              <span className="block text-slate-500">that solves</span>
              <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                real problems.
              </span>
            </h2>

            <div className="mt-10 flex items-center gap-10">
              <div>
                <p className="text-3xl font-semibold text-white sm:text-4xl">
                  5+
                </p>
                <p className="mt-2 text-xs tracking-wide text-slate-500 sm:text-sm">
                  Years in senior software engineering
                </p>
              </div>

              <div className="h-12 w-px bg-slate-800" />

              <div>
                <p className="text-3xl font-semibold text-white sm:text-4xl">
                  3
                </p>
                <p className="mt-2 text-xs tracking-wide text-slate-500 sm:text-sm">
                  Engineering organizations
                </p>
              </div>
            </div>
          </div>

          {/* Narrative */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-lg leading-9 text-slate-300 sm:text-xl">
              I'm a Senior Software Engineer who enjoys working at the intersection of
              product engineering, system design and problem-solving.
            </p>

            <p className="mt-6 text-base leading-8 text-slate-400">
              My journey has taken me from building customer-facing e-commerce
              experiences at 6thStreet to improving operational systems at Turno
              and engineering enterprise platforms at EY.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-400">
              Across these environments, I've learned that great software is
              more than working functionality. It's about understanding the
              underlying problem, making thoughtful engineering decisions and
              creating solutions that deliver measurable value.
            </p>

            <p className="mt-5 text-base leading-8 text-slate-400">
              I enjoy taking ownership of challenging problems, learning new
              technologies and continuously improving the way I design and build
              software.
            </p>
          </div>
        </div>

        {/* Engineering Philosophy */}
        <div className="mt-28 border-t border-slate-800/80 pt-12">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-indigo-400">
                HOW I THINK
              </p>

              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                My engineering principles.
              </h3>
            </div>

            <p className="max-w-sm text-sm leading-7 text-slate-500">
              The principles that guide how I approach engineering challenges
              and build products.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.number}
                  className="group border-t border-slate-800 pt-6 transition-colors duration-300 hover:border-indigo-400/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-600">
                      {principle.number}
                    </span>

                    <Icon className="h-5 w-5 text-indigo-400 transition-transform duration-300 group-hover:-translate-y-1" />
                  </div>

                  <h4 className="mt-8 text-xl font-semibold text-white">
                    {principle.title}
                  </h4>

                  <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education */}
        <div className="mt-28 border-t border-slate-800/80 pt-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-5">
              <div className="mt-1">
                <GraduationCap className="h-6 w-6 text-indigo-400" />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-indigo-400">
                  EDUCATION
                </p>

                <h3 className="mt-3 text-lg font-semibold text-white sm:text-xl">
                  B.Tech in Electronics & Communication Engineering
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Mother Theresa Institute of Engineering and Technology
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  2018 — 2021 · Andhra Pradesh, India
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-slate-800 pt-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
              <div>
                <p className="text-2xl font-semibold text-white">8.0</p>
                <p className="mt-1 text-xs text-slate-500">CGPA / 10</p>
              </div>

              <ArrowUpRight className="h-4 w-4 text-slate-600" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
