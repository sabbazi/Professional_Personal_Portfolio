import React from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
}

export interface Skill {
  id:string;
  name: string;
  // Fix: Changed JSX.Element to React.ReactNode to resolve namespace error.
  icon: React.ReactNode;
}

export interface NavLink {
    name: string;
    ref: React.RefObject<HTMLDivElement>;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  credentialUrl?: string;
}
