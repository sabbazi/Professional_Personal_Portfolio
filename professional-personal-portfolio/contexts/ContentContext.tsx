import React, { createContext, useState } from 'react';
import type { Project, Skill, Certificate } from '../types';
import { personalInfo as defaultPersonalInfo } from '../config';
import { PROJECTS as defaultProjects, SKILLS as defaultSkills, CERTIFICATES as defaultCertificates } from '../constants';

// Generic helper to get serializable data from localStorage
const getFromStorage = (key: string, defaultValue: any) => {
  if (typeof window === 'undefined') return defaultValue;
  const stored = localStorage.getItem(key);
  if (!stored) return defaultValue;
  try {
    return JSON.parse(stored);
    // Fix: Renamed 'error' to 'err' to resolve a potential scoping issue. The original variable name may conflict with other identifiers, causing the compiler to fail to find 'key' and 'error' in this scope.
  } catch (err) {
    console.error(`Error parsing JSON from localStorage key "${key}":`, err);
    return defaultValue;
  }
};

// Generic helper to set serializable data to localStorage
const setInStorage = (key: string, value: any) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    // Fix: Renamed 'error' to 'err' for consistency and to avoid potential scoping issues.
  } catch (err) {
    console.error(`Error setting localStorage key "${key}":`, err);
  }
};

// Specialized function to load skills and re-attach icon components
const getSkillsFromStorage = (): Skill[] => {
    if (typeof window === 'undefined') return defaultSkills;

    const stored = localStorage.getItem('portfolio-skills');
    if (!stored) return defaultSkills;

    try {
        const storedSkills: { id: string, name: string }[] = JSON.parse(stored);
        
        const defaultIconMap = new Map<string, React.ReactNode>();
        defaultSkills.forEach(skill => defaultIconMap.set(skill.id, skill.icon));

        return storedSkills.map(storedSkill => ({
            ...storedSkill,
            icon: defaultIconMap.get(storedSkill.id) || '✨'
        }));
    // Fix: Renamed 'error' to 'err' for consistency and to avoid potential scoping issues.
    } catch (err) {
        console.error(`Error parsing skills from localStorage:`, err);
        return defaultSkills;
    }
}

// Specialized function to save only serializable skill data
const setSkillsInStorage = (skills: Skill[]) => {
    if (typeof window === 'undefined') return;
    try {
        const serializableSkills = skills.map(s => ({ id: s.id, name: s.name }));
        localStorage.setItem('portfolio-skills', JSON.stringify(serializableSkills));
    // Fix: Renamed 'error' to 'err' for consistency and to avoid potential scoping issues.
    } catch (err) {
        console.error(`Error setting skills in localStorage:`, err);
    }
}

interface ContentContextType {
  personalInfo: typeof defaultPersonalInfo;
  projects: Project[];
  skills: Skill[];
  certificates: Certificate[];
  setPersonalInfo: (info: typeof defaultPersonalInfo) => void;
  setProjects: (projects: Project[]) => void;
  setSkills: (skills: Skill[]) => void;
  setCertificates: (certificates: Certificate[]) => void;
}

export const ContentContext = createContext<ContentContextType>({
  personalInfo: defaultPersonalInfo,
  projects: defaultProjects,
  skills: defaultSkills,
  certificates: defaultCertificates,
  setPersonalInfo: () => {},
  setProjects: () => {},
  setSkills: () => {},
  setCertificates: () => {},
});

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [personalInfo, setPersonalInfoState] = useState(() => getFromStorage('portfolio-personalInfo', defaultPersonalInfo));
  const [projects, setProjectsState] = useState(() => getFromStorage('portfolio-projects', defaultProjects));
  const [skills, setSkillsState] = useState(getSkillsFromStorage);
  const [certificates, setCertificatesState] = useState(() => getFromStorage('portfolio-certificates', defaultCertificates));


  const setPersonalInfo = (info: typeof defaultPersonalInfo) => {
    setPersonalInfoState(info);
    setInStorage('portfolio-personalInfo', info);
  };

  const setProjects = (newProjects: Project[]) => {
    setProjectsState(newProjects);
    setInStorage('portfolio-projects', newProjects);
  };
  
  const setSkills = (newSkills: Skill[]) => {
    setSkillsState(newSkills);
    setSkillsInStorage(newSkills);
  };

  const setCertificates = (newCertificates: Certificate[]) => {
    setCertificatesState(newCertificates);
    setInStorage('portfolio-certificates', newCertificates);
  };


  return (
    <ContentContext.Provider value={{ personalInfo, projects, skills, certificates, setPersonalInfo, setProjects, setSkills, setCertificates }}>
      {children}
    </ContentContext.Provider>
  );
};
