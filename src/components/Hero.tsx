import React from "react";
import kirankumarMedikurthyProfileImage from "../assests/profileImage/kirankumar-medikurthy-pic.jpg";

import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Download,
  MapPin,
  Phone,
  Code2,
} from "lucide-react";

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleResumeViewer = () => {
    window.open(
      "https://drive.google.com/file/d/1kDSL7niN76HLp1s92vEUyx3IQm9GtFiQ/view?usp=sharing",
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#080D1A] text-white"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[140px]" />

        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-purple-600/10 blur-[140px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen max-w-7xl mx-auto px-6 lg:px-12 flex items-center py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center w-full">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative group">
              {/* Background glow */}
              <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-pink-500/20 blur-2xl opacity-60 group-hover:opacity-100 transition duration-700" />

              {/* Image Container */}
              <div className="relative w-[260px] h-[320px] sm:w-[320px] sm:h-[390px] lg:w-[370px] lg:h-[450px] rounded-[28px] overflow-hidden border border-white/10 bg-slate-900 shadow-2xl">
                <img
                  src={kirankumarMedikurthyProfileImage}
                  alt="Kiran Kumar Medikurthy - Senior Software Engineer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A]/70 via-transparent to-transparent" />

                {/* Image Caption */}
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-white font-semibold text-lg">
                    Kiran Kumar Medikurthy
                  </p>
                  <p className="text-slate-300 text-sm mt-1">
                    Senior Software Engineer
                  </p>
                </div>
              </div>

              {/* Floating Tech Card */}
              <div className="absolute -right-5 top-10 sm:-right-8 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/15">
                    <Code2 className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">
                      Full Stack
                    </p>
                    <p className="text-slate-400 text-xs">Development</p>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="absolute -left-4 bottom-16 sm:-left-8 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-slate-200">
                    Bengaluru, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="text-center lg:text-left">
            {/* Intro Label */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 mb-7">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-indigo-300 font-medium">
                Senior Software Engineer | Building Scalable Products
              </span>
            </div>

            {/* Name */}
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1]">
              Hi, I'm
              <span className="block mt-2 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Kiran Kumar
              </span>
              <span className="block text-3xl sm:text-4xl xl:text-5xl text-slate-300 mt-3 font-light">
                Medikurthy
              </span>
            </h1>

            {/* Professional Headline */}
            <h2 className="mt-7 text-xl sm:text-2xl font-medium text-slate-300 leading-relaxed">
              Full Stack Engineer
              <span className="text-indigo-400"> | </span>
              <span className="text-indigo-400">React & Java Spring Boot</span>
            </h2>

            {/* Description */}
            <p className="mt-6 text-base sm:text-lg text-slate-400 leading-8 max-w-xl mx-auto lg:mx-0">
              I build scalable, high-performance applications with a focus on
              clean architecture, exceptional user experiences, and solving
              meaningful engineering problems.
            </p>

            {/* Contact Information */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-4 mt-7 text-sm text-slate-400">
              <a
                href="mailto:kirankumarmedikurthy@gmail.com"
                className="flex items-center gap-2 hover:text-indigo-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                Email
              </a>

              <a
                href="tel:+916300864688"
                className="flex items-center gap-2 hover:text-purple-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-purple-400" />
                Phone
              </a>

              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-pink-400" />
                Bengaluru, India
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-10">
              <button
                onClick={handleResumeViewer}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-1"
              >
                <Download className="w-5 h-5" />
                View Resume
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={scrollToAbout}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-semibold transition-all duration-300"
              >
                Explore Portfolio
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-5 mt-9">
              <span className="text-sm text-slate-500">Find me on</span>

              <a
                href="https://github.com/kirankumar-medikurthy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href="https://linkedin.com/in/kirankumar-medikurthy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-slate-400 hover:text-indigo-400 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href="mailto:kirankumarmedikurthy@gmail.com"
                aria-label="Email"
                className="text-slate-400 hover:text-pink-400 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
