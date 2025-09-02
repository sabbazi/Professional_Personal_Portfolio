import React, { useContext } from 'react';
import Section from './Section';
import ProjectCard from './ProjectCard';
import { ContentContext } from '../contexts/ContentContext';

const Projects: React.FC = () => {
  const { projects } = useContext(ContentContext);

  return (
    <Section id="projects" title="My Projects" className="bg-secondary">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div key={project.id} className="animate-fade-in-up" style={{ animationDelay: `${0.2 * (index + 2)}s` }}>
            <ProjectCard {...project} />
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
