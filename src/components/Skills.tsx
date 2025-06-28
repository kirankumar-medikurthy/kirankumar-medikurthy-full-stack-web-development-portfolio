import React from 'react';
import { Code, Palette, Database, Wrench, Globe, Zap } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      category: 'Frontend Development',
      icon: Code,
      color: 'from-indigo-600 to-indigo-700',
      skills: [
        { name: 'React.js', level: 95 },
        { name: 'Next.js', level: 90 },
        { name: 'JavaScript', level: 95 },
        { name: 'TypeScript', level: 85 },
        { name: 'HTML5', level: 98 },
        { name: 'CSS3', level: 92 }
      ]
    },
    {
      category: 'Styling & UI',
      icon: Palette,
      color: 'from-purple-600 to-purple-700',
      skills: [
        { name: 'SCSS', level: 90 },
        { name: 'Material-UI', level: 88 },
        { name: 'Responsive Design', level: 95 },
        { name: 'ScandiPwa', level: 80 }
      ]
    },
    {
      category: 'Backend & Database',
      icon: Database,
      color: 'from-pink-600 to-pink-700',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 82 },
        { name: 'MySQL', level: 80 },
        { name: 'MongoDB', level: 78 },
        { name: 'Python', level: 75 },
        { name: 'Java', level: 70 }
      ]
    },
    {
      category: 'Tools & Technologies',
      icon: Wrench,
      color: 'from-cyan-600 to-cyan-700',
      skills: [
        { name: 'Redux Toolkit', level: 88 },
        { name: 'Git', level: 92 },
        { name: 'Postman', level: 85 },
        { name: 'Vercel', level: 80 }
      ]
    }
  ];

  const specializations = [
    {
      icon: Globe,
      title: 'E-commerce Development',
      description: 'Experience with large-scale e-commerce platforms, payment integrations, and user experience optimization.',
      color: 'from-green-600 to-emerald-600'
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Expertise in reducing API calls, improving load times, and implementing efficient caching strategies.',
      color: 'from-orange-600 to-red-600'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Skills & <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Expertise</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks for building exceptional web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800/50 hover:border-indigo-500/30 transition-all duration-300">
              <div className="flex items-center space-x-3 mb-8">
                <div className={`p-3 bg-gradient-to-r ${category.color} rounded-xl`}>
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{category.category}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-300 font-medium">{skill.name}</span>
                      <span className="text-slate-400 text-sm font-mono">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-800/50 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Specializations */}
        <div className="grid md:grid-cols-2 gap-8">
          {specializations.map((spec, index) => (
            <div key={index} className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800/50 hover:border-purple-500/30 transition-all duration-300 group">
              <div className="flex items-start space-x-4">
                <div className={`p-4 bg-gradient-to-r ${spec.color} rounded-xl group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                  <spec.icon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors">
                    {spec.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {spec.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Programming Languages */}
        <div className="mt-16 bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-800/50">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Programming <span className="text-indigo-400">Languages</span>
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['JavaScript', 'TypeScript', 'Python', 'Java'].map((lang, index) => (
              <div key={index} className="group">
                <div className="bg-slate-800/50 hover:bg-slate-700/50 px-6 py-3 rounded-xl border border-slate-700/50 hover:border-indigo-500/50 transition-all duration-300 hover:scale-105">
                  <span className="text-slate-300 group-hover:text-white font-mono font-medium">
                    {lang}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;