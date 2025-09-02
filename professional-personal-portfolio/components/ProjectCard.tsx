
import React from 'react';
import type { Project } from '../types';

const ProjectCard: React.FC<Project> = ({ title, description, imageUrl, tags, liveUrl, codeUrl }) => {
  return (
    <div className="bg-primary rounded-lg shadow-lg overflow-hidden h-full flex flex-col group transition-all duration-300 hover:shadow-accent/20 hover:shadow-2xl hover:scale-[1.02]">
      <div className="relative h-60 overflow-hidden">
        <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold font-display text-light mb-2">{title}</h3>
        <p className="text-medium mb-4 flex-grow">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map(tag => (
            <span key={tag} className="bg-secondary text-accent text-xs font-semibold px-2.5 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
       <div className="p-6 pt-0 mt-auto flex justify-start space-x-4">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-accent font-semibold flex items-center space-x-1 transition-colors hover:text-blue-400">
              <span>Live Demo</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
          )}
          {codeUrl && (
            <a href={codeUrl} target="_blank" rel="noopener noreferrer" className="text-accent font-semibold flex items-center space-x-1 transition-colors hover:text-blue-400">
              <span>View Code</span>
               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l-4 4-4-4 4-4" /></svg>
            </a>
          )}
        </div>
    </div>
  );
};

export default ProjectCard;
