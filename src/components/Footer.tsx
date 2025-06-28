import React from 'react';
import { Code, Heart, ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/kirankumar-medikurthy', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/kirankumar-medikurthy', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:kirankumarmedikurthy@gmail.com', label: 'Email' }
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                <div className="p-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-xl">
                  <Code className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-xl blur opacity-30"></div>
              </div>
              <div>
                <span className="text-xl font-bold text-white">Kiran Kumar Medikurthy</span>
                <div className="text-sm text-indigo-400 font-mono">Frontend Engineer</div>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-md">
              Skilled Software Engineer specializing in creating scalable solutions, 
              improving efficiency, and using data insights to support growth and smart decision-making.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-indigo-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get In Touch</h3>
            <div className="space-y-2 text-sm">
              <p className="text-slate-400">
                <span className="text-slate-300">Email:</span><br />
                kirankumarmedikurthy@gmail.com
              </p>
              <p className="text-slate-400">
                <span className="text-slate-300">Phone:</span><br />
                +91-6300864688
              </p>
              <p className="text-slate-400">
                <span className="text-slate-300">Location:</span><br />
                Bengaluru, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-800/50">
          <div className="flex items-center space-x-2 text-slate-400 mb-4 md:mb-0">
            <span>Built with</span>
            <Heart className="h-4 w-4 text-red-500 animate-pulse" />
            <span>using React & TypeScript</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-400 hover:text-white transition-colors hover:scale-110"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-slate-400 hover:text-indigo-400 transition-colors group"
          >
            <span className="text-sm">Back to top</span>
            <ArrowUp className="h-4 w-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800/50 text-center">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Kiran Kumar Medikurthy. All rights reserved. | 
            <span className="ml-1">Available for new opportunities</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;