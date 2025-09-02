import React, { useContext } from 'react';
import Section from './Section';
import { ContentContext } from '../contexts/ContentContext';

const About: React.FC = () => {
  const { personalInfo } = useContext(ContentContext);

  return (
    <Section id="about" title="About Me" className="bg-secondary">
      <div className="grid md:grid-cols-5 gap-12 items-center max-w-5xl mx-auto">
        <div className="md:col-span-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="relative w-full aspect-square rounded-lg shadow-2xl overflow-hidden group">
            <img 
              src={personalInfo.about.imageUrl} 
              alt={personalInfo.name} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-accent opacity-20 group-hover:opacity-0 transition-opacity duration-300"></div>
          </div>
        </div>
        <div className="md:col-span-3 text-left animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <p className="text-lg text-medium mb-4">
            {personalInfo.about.p1}
          </p>
          <p className="text-lg text-medium mb-4">
            {personalInfo.about.p2}
          </p>
          <p className="text-lg text-medium">
            {personalInfo.about.p3}
          </p>
        </div>
      </div>
    </Section>
  );
};

export default About;
