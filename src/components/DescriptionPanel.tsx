import React from 'react';
import * as Icons from 'lucide-react';
import { Experience, PersonalInfo } from '../types/resume';

interface DescriptionPanelProps {
  selectedExperience: Experience | null;
  personalInfo: PersonalInfo;
}

const DescriptionPanel: React.FC<DescriptionPanelProps> = ({
  selectedExperience,
  personalInfo
}) => {
  const getTechnologyColor = (category: string) => {
    const colors = {
      frontend: 'bg-green-500/20 text-green-400 border-green-500/30',
      backend: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      database: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      cloud: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      tool: 'bg-slate-500/20 text-slate-400 border-slate-500/30'
    };
    return colors[category as keyof typeof colors] || colors.tool;
  };

  if (!selectedExperience) {
    return (
      <div className="bg-slate-800/30 rounded-xl border border-slate-700 p-8 h-full">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
            <Icons.User className="text-blue-400" size={32} />
            Professional Summary
          </h2>
        </div>

        <div className="prose prose-slate prose-invert max-w-none">
          <p className="text-slate-300 leading-relaxed text-lg">
            {personalInfo.summary}
          </p>
        </div>

        <div className="mt-12 p-6 bg-slate-700/30 rounded-lg border border-slate-600">
          <div className="flex items-center gap-3 mb-4">
            <Icons.ArrowLeft className="text-blue-400" size={20} />
            <span className="text-blue-400 font-medium">Get Started</span>
          </div>
          <p className="text-slate-300">
            Click on any work experience on the right to view detailed information, achievements, and technologies used.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/30 rounded-xl border border-slate-700 p-8 h-full">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">
          {selectedExperience.title}
        </h2>
        <p className="text-xl text-blue-400 font-medium mb-4">
          {selectedExperience.company}
        </p>
        <div className="flex items-center gap-6 text-slate-400">
          <div className="flex items-center gap-2">
            <Icons.Calendar size={16} />
            <span>{selectedExperience.period}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icons.MapPin size={16} />
            <span>{selectedExperience.location}</span>
          </div>
        </div>
      </div>

      {/* Technologies */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Icons.Wrench className="text-blue-400" size={18} />
          Technologies & Tools
        </h3>
        <div className="flex flex-wrap gap-3">
          {selectedExperience.technologies.map((tech, index) => (
            <span
              key={index}
              className={`px-4 py-2 rounded-lg text-sm font-medium border ${getTechnologyColor(tech.category)}`}
            >
              {tech.name}
            </span>
          ))}
        </div>
      </div>

      {/* Description */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Icons.FileText className="text-blue-400" size={18} />
          Role Overview
        </h3>
        <p className="text-slate-300 leading-relaxed">
          {selectedExperience.description}
        </p>
      </div>

      {/* Achievements */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Icons.Trophy className="text-blue-400" size={18} />
          Key Achievements
        </h3>
        <ul className="space-y-3">
          {selectedExperience.achievements.map((achievement, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-2 h-2 bg-blue-400 rounded-full mt-2" />
              <span className="text-slate-300 leading-relaxed">
                {achievement}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DescriptionPanel;