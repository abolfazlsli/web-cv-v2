import React, { useState } from 'react';
import Header from './components/Header';
import SkillsSection from './components/SkillsSection';
import ExperienceCard from './components/ExperienceCard';
import DescriptionPanel from './components/DescriptionPanel';
import Footer from './components/Footer';
import { personalInfo, skills, experiences } from './data/resumeData';
import { Experience } from './types/resume';

function App() {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);

  return (
    <>
    <div className="h-fit">
      <div className='w-[100%] p-[10px] bg-blue-600 flex justify-center items-center'>
        <a href='https://abolfazlsli.github.io/cv'>
          <h1 className='text-white underline cursor-pointer'>
            Old version of my web-cv
          </h1>
        </a>
      </div>
      <Header personalInfo={personalInfo} />
      
      <main className="max-w-7xl mx-auto px-6 pb-12 h-fit">
        <SkillsSection skills={skills} />
        
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-8 h-fit">
          {/* Description Panel - Left Side (Sticky) */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <div className="sticky top-4 lg:top-8 h-fit max-h-[calc(100vh-120px)] overflow-y-auto thin-scrollbar">
              <DescriptionPanel 
                selectedExperience={selectedExperience}
                personalInfo={personalInfo}
              />
            </div>
          </div>

          {/* Experience Cards - Right Side (Scrollable) */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M8 6a2 2 0 00-2 2v6.002" />
                </svg>
                Work Experience
              </h2>
              <p className="text-slate-400 mt-2">Click on any experience to view detailed information</p>
            </div>
            
            <div className="space-y-6 overflow-y-auto max-h-full pr-2 thin-scrollbar">
              {experiences.map((experience) => (
                <ExperienceCard
                  key={experience.id}
                  experience={experience}
                  isSelected={selectedExperience?.id === experience.id}
                  onClick={() => setSelectedExperience(experience)}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      

      <style jsx>{`
        @media print {
          .thin-scrollbar {
            overflow-y: visible !important;
            max-height: none !important;
          }
          
          .sticky {
            position: static !important;
          }
          
          .grid {
            display: block !important;
          }
          
          .lg\\:col-span-2,
          .lg\\:col-span-3 {
            width: 100% !important;
          }
        }
      `}</style>
    </div>
    <Footer />
    </>
  );
}

export default App;