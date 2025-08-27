import React from 'react';
import * as Icons from 'lucide-react';
import { Skill } from '../types/resume';

interface SkillsSectionProps {
  skills: Skill[];
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const getIcon = (iconName: string) => {
    const IconComponent = Icons[iconName as keyof typeof Icons] as React.ComponentType<any>;
    return IconComponent ? <IconComponent size={20} /> : <Icons.Code size={20} />;
  };

  const getSkillLevelColor = (level: number) => {
    if (level >= 5) return 'bg-blue-500';
    if (level >= 4) return 'bg-blue-400';
    if (level >= 3) return 'bg-slate-400';
    return 'bg-slate-500';
  };

  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <Icons.Zap className="text-blue-400" size={24} />
        Core Skills
      </h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 hover:border-blue-400 transition-all duration-300 hover:scale-105 group"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="text-blue-400 group-hover:text-blue-300 transition-colors">
                {getIcon(skill.icon)}
              </div>
              
              <div className="text-center">
                <h3 className="text-white font-medium text-sm">{skill.name}</h3>
                
                <div className="flex gap-1 mt-2 justify-center">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`w-2 h-2 rounded-full ${
                        level <= skill.level
                          ? getSkillLevelColor(skill.level)
                          : 'bg-slate-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;