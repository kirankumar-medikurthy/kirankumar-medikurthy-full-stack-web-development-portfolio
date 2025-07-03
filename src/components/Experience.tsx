import React from "react";
import {
  MapPin,
  Calendar,
  ExternalLink,
  Briefcase,
  TrendingUp,
} from "lucide-react";

const Experience: React.FC = () => {
  const experiences = [
    {
      title: "Software Engineer",
      company: "Turno",
      location: "Bengaluru",
      period: "June 2024 – Present",
      description:
        "Leading development of internal applications and systems that streamline loan processing operations and improve business efficiency.",
      projects: [
        {
          name: "Internal Loan Processing App",
          achievements: [
            "Developed interactive workflow for Field Investigation, streamlining Credit Verification and Customer Profile Validation",
            "Built operations dashboard improving traceability and data-driven decision-making",
            "Implemented TVR flow reducing errors and increasing FTR loans by 60%",
            "Developed Service Fee flow with real-time dashboard for enhanced transparency",
          ],
        },
        {
          name: "Early Warning System",
          achievements: [
            "Developed system to reduce EMI default rates using kilometers driven as risk factor",
            "Implemented Geofencing and customer profiling for risk assessment",
            "Automated monthly risk classification for proactive intervention",
          ],
        },
        {
          name: "Cost Optimization & Integration",
          achievements: [
            "Implemented Experian Credit Report Integration reducing CIBIL API costs from Rs 60 to 15 per hit",
            "Developed automated Lender Document ZIP Download feature",
            "Built Stamp Inventory Management System integrated with Digio",
            "Created BRE Dashboard for monitoring financial parameters",
          ],
        },
      ],
      technologies: [
        "HTML",
        "CSS",
        "SCSS",
        "Styled components",
        "Javascript",
        "React.js",
        "Material UI",
        "Next.js",
        "springboot",
        "Java",
        "Mysql",
      ],
      impact: { metric: "60%", description: "FTR Loans Increase" },
    },
    {
      title: "Frontend Engineer",
      company: "6thstreet (Modex Trading Private Limited)",
      location: "Bengaluru",
      period: "Feb 2022 – May 2024",
      description:
        "Enhanced e-commerce platform features and optimized user experience for a leading fashion retail website.",
      projects: [
        {
          name: "User Experience Enhancement",
          achievements: [
            "Enhanced product detail pages with Three-Time Zoom Functionality",
            "Implemented and enhanced Live Shopping feature boosting sales engagement",
            "Developed Search Suggestion Feature enhancing user experience",
            "Enhanced mobile site with Mega Menu feature improving navigation",
          ],
        },
        {
          name: "Performance & Integration",
          achievements: [
            "Optimized website performance by reducing multiple Algolia API requests",
            "Developed and integrated Influencer Dashboard centralizing key information",
            "Enhanced Product Landing Page with Color Variants and Flip Image features",
            "Implemented Nationality ID Capturing for Oman region delivery process",
          ],
        },
      ],
      technologies: [
        "HTML",
        "CSS",
        "SCSS",
        "Javascript",
        "React.js",
        "Typescript",
        "Scandi PWA",
      ],
      impact: { metric: "40%", description: "Performance Improvement" },
    },
  ];

  return (
    <section id="experience" className="py-20 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Work{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            A journey of building scalable solutions, optimizing performance,
            and driving business growth through innovative technology.
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-600 via-purple-600 to-pink-600"></div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden md:block absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 w-6 h-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full border-4 border-slate-950 z-10 shadow-lg shadow-indigo-600/50"></div>

                <div
                  className={`w-full md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                  } md:ml-0`}
                >
                  <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-slate-800/50 hover:border-indigo-500/30 transition-all duration-300 hover:scale-[1.02] group">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                          {exp.title}
                        </h3>
                        <div className="flex items-center space-x-2 mb-2">
                          <Briefcase className="h-5 w-5 text-indigo-400" />
                          <span className="text-lg font-semibold text-indigo-400">
                            {exp.company}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-slate-400 text-sm">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-left sm:text-center ml-0 sm:ml-4">
                        <div className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                          {exp.impact.metric}
                        </div>
                        <div className="text-xs text-slate-400">
                          {exp.impact.description}
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-300 mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="space-y-6 mb-6">
                      {exp.projects.map((project, projectIndex) => (
                        <div
                          key={projectIndex}
                          className="bg-slate-800/30 rounded-xl p-5 sm:p-6 border border-slate-700/30"
                        >
                          <h4 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                            <TrendingUp className="h-5 w-5 text-purple-400" />
                            <span>{project.name}</span>
                          </h4>
                          <ul className="space-y-2">
                            {project.achievements.map(
                              (achievement, achIndex) => (
                                <li
                                  key={achIndex}
                                  className="flex items-start space-x-3 text-slate-300"
                                >
                                  <ExternalLink className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                                  <span className="text-sm leading-relaxed">
                                    {achievement}
                                  </span>
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-slate-800/50 text-slate-300 text-sm rounded-full border border-slate-700/50 hover:bg-slate-700/50 hover:border-indigo-500/50 transition-all duration-300 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
