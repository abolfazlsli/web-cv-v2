import React from 'react';
import * as Icons from 'lucide-react';
import { PersonalInfo } from '../types/resume';

interface HeaderProps {
  personalInfo: PersonalInfo;
}

const Header: React.FC<HeaderProps> = ({ personalInfo }) => {
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <header className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700 mb-8">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
          {/* Profile Photo */}
          <div className="flex-shrink-0 lg:order-first">
            <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-4 border-slate-700 shadow-xl overflow-hidden">
              {/* Replace the src below with your actual photo */}
              <img
                src=""
                alt={`${personalInfo.name} - Profile Photo`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to initials if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `
                      <div class="w-full h-full flex items-center justify-center text-white text-4xl lg:text-5xl font-bold">
                        ${personalInfo.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    `;
                  }
                }}
              />
            </div>
          </div>

          {/* Personal Info */}
          <div className="flex-1 lg:ml-8">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2 tracking-tight">
              {personalInfo.name}
            </h1>
            <p className="text-xl text-blue-400 font-medium mb-4">
              {personalInfo.title}
            </p>
            
            {/* Contact Info */}
            <div className="flex flex-wrap gap-6 text-slate-300">
              <div className="flex items-center gap-2">
                <Icons.Mail size={16} className="text-blue-400" />
                <a href={`mailto:${personalInfo.email}`}><span className="text-sm">{personalInfo.email}</span></a>
              </div>
              <div className="flex items-center gap-2">
                <Icons.Phone size={16} className="text-blue-400" />
                <a href={`tel:${personalInfo.phone}`}><span className="text-sm">{personalInfo.phone}</span></a>
              </div>
              <div className="flex items-center gap-2">
                <Icons.MapPin size={16} className="text-blue-400" />
                <span className="text-sm">{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icons.Linkedin size={16} className="text-blue-400" />
                <a target='_blank' href={`https://www.${personalInfo.linkedin}`}><span className="text-sm">{personalInfo.linkedin}</span></a>
              </div>
              <div className="flex items-center gap-2">
                <Icons.Github size={16} className="text-blue-400" />
                <a target='_blank' href={`https://www.${personalInfo.github}`}><span className="text-sm">{personalInfo.github}</span></a>
              </div>
            </div>
          </div>

          {/* Export Button */}
          <div className="flex-shrink-0">
            <button
              onClick={handleExportPDF}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              <Icons.Download size={18} />
              Export PDF
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;