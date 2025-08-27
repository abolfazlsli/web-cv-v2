import React from 'react';
import * as Icons from 'lucide-react';
import { Experience } from '../types/resume';

interface ExperienceCardProps {
  experience: Experience;
  isSelected: boolean;
  onClick: () => void;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  isSelected,
  onClick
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

  return (
    <div
      onClick={onClick}
      className={`cursor-pointer transition-all duration-300 rounded-xl p-6 border ${
        isSelected
          ? 'bg-blue-500/10 border-blue-400 shadow-lg shadow-blue-500/20'
          : 'bg-slate-800/50 border-slate-700 hover:border-slate-600 hover:bg-slate-800/70'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-1">
            {experience.title}
          </h3>
          <p className="text-blue-400 font-medium mb-1">
            {experience.company}
          </p>
          <div className="flex items-center gap-4 text-slate-400 text-sm">
            <div className="flex items-center gap-1">
              <Icons.Calendar size={14} />
              {experience.period}
            </div>
            <div className="flex items-center gap-1">
              <Icons.MapPin size={14} />
              {experience.location}
            </div>
          </div>
        </div>
        <div className={`transition-transform duration-300 ${isSelected ? 'rotate-90' : ''}`}>
          <Icons.ChevronRight className="text-slate-400" size={20} />
        </div>
      </div>

      {/* Skills Summary */}
      <p className="text-slate-300 text-sm mb-4 leading-relaxed">
        {experience.skillsSummary}
      </p>

      {/* Technology Tags */}
      <div className="flex flex-wrap gap-2">
        {experience.technologies.slice(0, 4).map((tech, index) => (
          <span
            key={index}
            className={`px-3 py-1 rounded-full text-xs font-medium border ${getTechnologyColor(tech.category)}`}
          >
            {tech.name}
          </span>
        ))}
        {experience.technologies.length > 4 && (
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-600/20 text-slate-400 border border-slate-600/30">
            +{experience.technologies.length - 4} more
          </span>
        )}
      </div>
    </div>
  );
};

export default ExperienceCard;