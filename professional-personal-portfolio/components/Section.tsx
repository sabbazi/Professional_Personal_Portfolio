
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, children, className = '' }) => {
  return (
    <section id={id} className={`w-full py-20 lg:py-32 ${className}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight text-light animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {title}
          </h2>
          <div className="w-24 h-1 bg-accent mt-4 rounded-full animate-fade-in-up" style={{ animationDelay: '0.3s' }}></div>
        </div>
        {children}
      </div>
    </section>
  );
};

export default Section;
