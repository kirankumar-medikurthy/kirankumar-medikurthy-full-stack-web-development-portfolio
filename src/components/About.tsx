import React from "react";
import {
  Target,
  Award,
  TrendingUp,
  Users,
  Code2,
  Lightbulb,
} from "lucide-react";

const About: React.FC = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Frontend Expertise",
      description:
        "Specialized in React.js, Next.js, and modern JavaScript frameworks with a focus on performance optimization.",
      color: "from-indigo-600 to-indigo-700",
    },
    {
      icon: TrendingUp,
      title: "Performance Optimization",
      description:
        "Proven track record of improving application performance, reducing load times, and enhancing user experience.",
      color: "from-purple-600 to-purple-700",
    },
    {
      icon: Lightbulb,
      title: "Innovation & Problem Solving",
      description:
        "Creative approach to solving complex technical challenges with scalable and maintainable solutions.",
      color: "from-pink-600 to-pink-700",
    },
    {
      icon: Users,
      title: "Cross-functional Collaboration",
      description:
        "Experience working with diverse teams including designers, backend engineers, and product managers.",
      color: "from-cyan-600 to-cyan-700",
    },
  ];

  const achievements = [
    { number: "3+", label: "Years Experience" },
    { number: "60%", label: "FTR Improvement" },
    { number: "75%", label: "Cost Reduction" },
    { number: "100%", label: "Project Success" },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
            About{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl sm:max-w-3xl mx-auto">
            Passionate about creating exceptional digital experiences through
            innovative solutions and cutting-edge technology.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-16">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Journey Card */}
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-slate-800/50 hover:border-indigo-500/30 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                <div className="p-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl">
                  <Target className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  My Journey
                </h3>
              </div>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-3">
                As a skilled Software Engineer with a strong foundation in
                Electronics and Communication Engineering, I've evolved into a
                frontend specialist who thrives on creating scalable solutions
                that drive business growth.
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-3">
                My experience spans from developing complex internal
                applications at Turno to enhancing e-commerce platforms at
                6thstreet, where I've consistently delivered solutions that
                improve operational efficiency and user engagement.
              </p>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                I believe in the power of data-driven decision making and have
                successfully implemented systems that reduce costs, improve
                performance, and enhance user experiences across various
                domains.
              </p>
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-slate-900/30 backdrop-blur-sm rounded-xl p-4 sm:p-6 border border-slate-800/30 text-center hover:border-indigo-500/30 transition-all duration-300"
                >
                  <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-1 sm:mb-2">
                    {achievement.number}
                  </div>
                  <div className="text-slate-400 text-xs sm:text-sm font-medium">
                    {achievement.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-slate-800/50 hover:border-purple-500/30 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-6 sm:mb-8">
                <div className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl">
                  <Award className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Core Strengths
                </h3>
              </div>

              <div className="space-y-6">
                {highlights.map((highlight, index) => (
                  <div key={index} className="group">
                    <div className="flex items-start space-x-4">
                      <div
                        className={`p-3 bg-gradient-to-r ${highlight.color} rounded-xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}
                      >
                        <highlight.icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base sm:text-lg font-semibold text-white mb-1 group-hover:text-indigo-400 transition-colors">
                          {highlight.title}
                        </h4>
                        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                          {highlight.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-slate-800/50 hover:border-cyan-500/30 transition-all duration-300">
          <div className="flex items-center space-x-3 mb-4 sm:mb-6">
            <div className="p-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl">
              <Award className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Education
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg sm:text-xl font-semibold text-white mb-1 sm:mb-2">
                B.Tech in Electronics and Communication Engineering
              </h4>
              <p className="text-indigo-400 text-sm font-medium mb-1 sm:mb-2">
                Mother Theresa Institute of Engineering and Technology
              </p>
              <p className="text-slate-400 text-sm mb-2">
                July 2018 – July 2021 | Andhra Pradesh, India
              </p>
              <div className="flex items-center space-x-2">
                <span className="text-slate-300 text-sm">CGPA:</span>
                <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent font-bold">
                  8.0 / 10
                </span>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-1 sm:mb-2">
                  8.0
                </div>
                <div className="text-slate-400 text-sm">
                  Academic Excellence
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
