import React from 'react';
import * as Icons from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-700 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left side - Copyright and name */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
              <Icons.User className="text-white" size={16} />
            </div>
            <div>
              <p className="text-slate-300 text-sm">
                © {currentYear} Alex Johnson. All rights reserved.
              </p>
              <p className="text-slate-500 text-xs">
                Built with React & TypeScript
              </p>
            </div>
          </div>

          {/* Center - Quick links */}
          <div className="flex items-center gap-6">
            <a
              href="#skills"
              className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200"
            >
              Skills
            </a>
            <a
              href="#experience"
              className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200"
            >
              Experience
            </a>
            <button
              onClick={() => window.print()}
              className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200 flex items-center gap-1"
            >
              <Icons.Download size={14} />
              Export PDF
            </button>
          </div>

          {/* Right side - Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com/in/alexjohnson"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
              aria-label="LinkedIn Profile"
            >
              <Icons.Linkedin size={20} />
            </a>
            <a
              href="https://github.com/alexjohnson"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
              aria-label="GitHub Profile"
            >
              <Icons.Github size={20} />
            </a>
            <a
              href="mailto:alex.johnson@email.com"
              className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
              aria-label="Send Email"
            >
              <Icons.Mail size={20} />
            </a>
            <a
              href="tel:+15551234567"
              className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
              aria-label="Call Phone"
            >
              <Icons.Phone size={20} />
            </a>
          </div>
        </div>

        {/* Bottom section - Additional info */}
        <div className="mt-6 pt-6 border-t border-slate-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs text-center sm:text-left">
              This resume is interactive and optimized for both web viewing and PDF export.
            </p>
            <div className="flex items-center gap-4 text-slate-500 text-xs">
              <div className="flex items-center gap-1">
                <Icons.Globe size={12} />
                <span>Available for remote work</span>
              </div>
              <div className="flex items-center gap-1">
                <Icons.MapPin size={12} />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;