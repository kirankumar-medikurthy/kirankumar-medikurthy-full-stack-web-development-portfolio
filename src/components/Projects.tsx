import React from "react";
import fassosProjectImage from "../assests/project-images/fassos-project-images/portfolio1.jpg";
import NutrifyProjectImage from "../assests/project-images/nutrify-project-images/Nutrify.png";
import {
  ExternalLink,
  Github,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Faaso's Food Delivery App",
      description:
        "Faaso's is an online food ordering web application that allows users to order food from their favorite restaurants with a seamless user experience.",
      image: fassosProjectImage,
      category: "Food Ordering Application",
      features: [
        "Social Sign-in/Sign-up.",
        "Categorized products page with offer section.",
        "Add to cart and payment gateway.",
        "Address page with navigation",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "React.js"],
      impact: {
        primary: "Conversion",
        secondary: "Efficiency",
        tertiary: "Onboarding",
      },
      githubLink:
        "https://github.com/kirankumar-medikurthy/fasso-s_project-Unit-3-",
      demoLink: "https://fassos-clone.vercel.app/",
      status: "Production",
      type: "Personal Project",
    },
    {
      title: "Nutrify",
      description:
        "In Nutrify Project clone mainly Emphasize one instrument named Nutricon, It mainly gives information about nutrition deficiency.",
      image: NutrifyProjectImage,
      category: "Nutricon Medical Platform",
      features: [
        "User Authentication and Authorization.",
        "Nutricon Instrument Product Details Page.",
        "Nutricion Deficiency Test Information Page.",
        "Nutricion device buying and selling page.",
        "Nutricion payment gateway.",
      ],
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "React.js",
        "Node.js",
        "Express.js",
        "Mongo DB",
        "Mobile Development",
        "API Optimization",
      ],
      impact: {
        primary: "Performance",
        secondary: "Accessibility",
        tertiary: "Engagement",
      },
      githubLink:
        "https://github.com/kirankumar-medikurthy/Nutrify-Unit-4-Project-",
      demoLink: "https://nutrifyunit4.vercel.app/",
      status: "Production",
      type: "E-commerce",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Live":
      case "Production":
        return "bg-green-600 text-white";
      case "Beta":
        return "bg-orange-600 text-white";
      default:
        return "bg-blue-600 text-white";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "E-commerce":
        return Star;
      case "Analytics":
        return TrendingUp;
      case "Optimization":
        return Zap;
      default:
        return Users;
    }
  };

  return (
    <section id="projects" className="py-20 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Featured{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Real-world applications that demonstrate expertise in scalable
            solutions, performance optimization, and user-centric design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-800/50 hover:border-indigo-500/30 transition-all duration-500 hover:scale-[1.02]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 sm:h-60 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-slate-900/80 backdrop-blur-sm text-slate-300 text-xs font-medium rounded-full border border-slate-700/50">
                    {project.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  {React.createElement(getTypeIcon(project.type), {
                    className: "h-6 w-6 text-white/80",
                  })}
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-slate-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-lg font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                      {project.impact.primary}
                    </div>
                    <div className="text-xs text-slate-400">Primary Impact</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      {project.impact.secondary}
                    </div>
                    <div className="text-xs text-slate-400">Secondary</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      {project.impact.tertiary}
                    </div>
                    <div className="text-xs text-slate-400">Additional</div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3 text-sm">
                    Key Features:
                  </h4>
                  <div className="grid grid-cols-1 gap-1">
                    {project.features
                      .slice(0, 4)
                      .map((feature, featureIndex) => (
                        <span
                          key={featureIndex}
                          className="text-slate-400 text-sm flex items-center space-x-2"
                        >
                          <ExternalLink className="h-3 w-3 text-cyan-400 flex-shrink-0" />
                          <span>{feature}</span>
                        </span>
                      ))}
                    {project.features.length > 4 && (
                      <span className="text-slate-500 text-xs mt-1">
                        +{project.features.length - 4} more features
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-slate-800/50 text-slate-300 text-xs rounded border border-slate-700/50 font-mono hover:bg-slate-700/50 hover:border-indigo-500/50 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="flex items-center justify-center space-x-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 text-sm" onClick={() => window.open(project.demoLink, "_blank")}>
                    <ExternalLink className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 text-sm border border-slate-700/50 hover:border-indigo-500/50" onClick={() => window.open(project.githubLink, "_blank")}>
                    <Github className="h-4 w-4" />
                    <span>Code</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 px-4">
          <p className="text-slate-400 mb-4">
            These projects showcase real-world impact and technical expertise in
            building scalable solutions.
          </p>
          <a
            href="https://github.com/kirankumar-medikurthy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-slate-400 hover:text-indigo-400 transition-colors"
          >
            <Github className="h-5 w-5" />
            <span>View more projects on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
