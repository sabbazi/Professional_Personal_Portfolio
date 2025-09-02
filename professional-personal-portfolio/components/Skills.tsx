import React, { useContext } from 'react';
import Section from './Section';
import SkillBadge from './SkillBadge';
import { ContentContext } from '../contexts/ContentContext';

const Skills: React.FC = () => {
  const { skills } = useContext(ContentContext);

  return (
    <Section id="skills" title="My Technical Skills" className="bg-primary">
      <div className="max-w-4xl mx-auto">
        <p className="text-center text-lg text-medium mb-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Here are a few technologies I've been working with recently. I'm always eager to learn and adapt to new tools and frameworks.
        </p>
        <div className="flex flex-wrap justify-center gap-6 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          {skills.map((skill) => (
            <SkillBadge key={skill.id} id={skill.id} name={skill.name} icon={skill.icon} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Skills;
