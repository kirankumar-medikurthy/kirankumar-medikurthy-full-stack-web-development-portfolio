import React from "react";
import kirankumarMedikurthyProfileImage from "../assests/profileImage/kirankumar-medikurthy-pic.jpg";
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  Download,
  MapPin,
  Phone,
} from "lucide-react";

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleResumeViewer = () => {
    const resumeDriveLink =
      "https://drive.google.com/file/d/1dUnVyG-dH98mCWteVgJDm6-ME0Y-olrl/view?usp=sharing";
    window.open(resumeDriveLink, "_blank");
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-600/15 rounded-full blur-3xl animate-pulse delay-500"></div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-5xl mx-auto">
          <div className="mt-[100px] mb-8 relative">
            <div className="w-40 h-40 mx-auto rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-1 mb-6">
              <div className="w-full h-full rounded-2xl bg-slate-900 p-6 flex items-center justify-center">
                <img
                  src={kirankumarMedikurthyProfileImage}
                  alt="Kiran Kumar Medikurthy"
                  className="w-full h-full rounded-xl object-cover"
                />
              </div>
            </div>
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl blur opacity-20 animate-pulse"></div>
          </div>

          {/* Name and Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            <span className="block font-mono text-2xl md:text-3xl text-indigo-400 mb-2">
              Hello, I'm
            </span>
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Kiran Kumar
            </span>
            <span className="block text-3xl md:text-4xl text-slate-300 font-light mt-2">
              Medikurthy
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-slate-300 mb-6 font-light">
            <span className="text-indigo-400 font-mono">Frontend Engineer</span>{" "}
            &
            <span className="text-purple-400 font-mono ml-2">
              Problem Solver
            </span>
          </h2>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center items-center gap-6 mb-8 text-slate-400">
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-indigo-400" />
              <span className="font-mono text-sm">
                kirankumarmedikurthy@gmail.com
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-purple-400" />
              <span className="font-mono text-sm">+91-6300864688</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-pink-400" />
              <span className="font-mono text-sm">Bengaluru, India</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Skilled Software Engineer with expertise in creating{" "}
            <span className="text-indigo-400 font-semibold">
              scalable solutions
            </span>
            , improving efficiency, and using{" "}
            <span className="text-purple-400 font-semibold">data insights</span>{" "}
            to support growth and smart decision-making.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <div className="flex space-x-4">
              <a
                href="https://github.com/kirankumar-medikurthy"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl border border-slate-700/50 hover:border-indigo-500/50 transition-all duration-300 hover:scale-110 group"
              >
                <Github className="h-6 w-6 text-slate-300 group-hover:text-indigo-400" />
              </a>
              <a
                href="https://linkedin.com/in/kirankumar-medikurthy"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 hover:scale-110 group"
              >
                <Linkedin className="h-6 w-6 text-slate-300 group-hover:text-purple-400" />
              </a>
              <a
                href="mailto:kirankumarmedikurthy@gmail.com"
                className="p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl border border-slate-700/50 hover:border-pink-500/50 transition-all duration-300 hover:scale-110 group"
              >
                <Mail className="h-6 w-6 text-slate-300 group-hover:text-pink-400" />
              </a>
            </div>

            <button
              className="flex items-center space-x-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-indigo-600/25"
              onClick={handleResumeViewer}
            >
              <Download className="h-5 w-5" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={scrollToAbout}
            className="animate-bounce p-2 text-slate-400 hover:text-indigo-400 transition-colors"
          >
            <ArrowDown className="h-8 w-8" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
