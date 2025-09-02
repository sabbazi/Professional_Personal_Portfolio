import React, { useContext } from 'react';
import { ContentContext } from '../contexts/ContentContext';

interface HeroProps {
  aboutRef: React.RefObject<HTMLDivElement>;
}

const Hero: React.FC<HeroProps> = ({ aboutRef }) => {
  const { personalInfo } = useContext(ContentContext);

  const scrollToAbout = () => {
    aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center bg-secondary overflow-hidden">
        {/* Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>

      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="max-w-3xl mx-auto">
          <p className="text-accent font-medium mb-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {personalInfo.hero.greeting}
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold font-display text-light mb-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            {personalInfo.hero.name}
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-medium mb-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            {personalInfo.hero.headline}
          </h2>
          <p className="text-lg md:text-xl text-medium max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            {personalInfo.hero.subheadline}
          </p>
          <div className="flex justify-center space-x-4 animate-fade-in-up" style={{ animationDelay: '1s' }}>
            <button 
              onClick={scrollToAbout}
              className="px-8 py-3 bg-accent text-light font-semibold rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 hover:bg-blue-500"
            >
              Learn More About Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
