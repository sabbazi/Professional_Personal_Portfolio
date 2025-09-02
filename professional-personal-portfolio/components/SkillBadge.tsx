
import React from 'react';
import type { Skill } from '../types';

const SkillBadge: React.FC<Skill> = ({ name, icon }) => {
  return (
    <div className="flex flex-col items-center justify-center p-4 w-32 h-32 bg-secondary rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-2 hover:shadow-accent/30 hover:shadow-lg">
      <div className="text-accent mb-2">
        {icon}
      </div>
      <span className="font-semibold text-light">{name}</span>
    </div>
  );
};

export default SkillBadge;
