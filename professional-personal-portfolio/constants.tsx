import React from 'react';
import type { Project, Skill, Certificate } from './types';

// SVG Icons for Skills
const ReactIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-3.5-9.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm7 0c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm-3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" transform="scale(3.5) translate(-13.5, -13.5) rotate(90 12 12) scale(0.4)" style={{transformOrigin: 'center center'}}><ellipse cx="12" cy="12" rx="10" ry="4.5"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"></ellipse><circle cx="12" cy="12" r="1.5"></circle></svg>;
const TypeScriptIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-2.196-.82 2.41 2.41-.823 3.495.823.823 3.495 2.196L12 17.14l-2.47-2.47.823-3.495zM21 9H9.5v2H21V9zm0 4H9.5v2H21v-2z"/></svg>;
const NodeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-2h2v2h-2zm-1-4v-2h2v2h-2zm-1-4V7h2v2H9zm6 0V7h2v2h-2z"/></svg>;
const TailwindIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/></svg>;
const FigmaIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M15 2H9C6.24 2 4 4.24 4 7v10c0 2.76 2.24 5 5 5h6c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5zm-3 4.5c1.38 0 2.5 1.12 2.5 2.5S13.38 11.5 12 11.5s-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5zM12 18c-2.21 0-4-1.79-4-4h8c0 2.21-1.79 4-4 4z"/></svg>;
const NextJSIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/><path d="M15.5 14.5l-3-3-3 3h6zM8.5 9.5l3 3 3-3h-6z"/></svg>;

export const SKILLS: Skill[] = [
  { id: 'skill-1', name: 'React', icon: <ReactIcon /> },
  { id: 'skill-2', name: 'TypeScript', icon: <TypeScriptIcon /> },
  { id: 'skill-3', name: 'Next.js', icon: <NextJSIcon /> },
  { id: 'skill-4', name: 'Node.js', icon: <NodeIcon /> },
  { id: 'skill-5', name: 'Tailwind CSS', icon: <TailwindIcon /> },
  { id: 'skill-6', name: 'Figma', icon: <FigmaIcon /> },
];


export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce site with features like product search, cart functionality, and user authentication.',
    imageUrl: 'https://picsum.photos/seed/project1/1000/800',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 'proj-2',
    title: 'Real-time Chat App',
    description: 'A responsive chat application using WebSockets for instant messaging, with support for multiple rooms and online user status.',
    imageUrl: 'https://picsum.photos/seed/project2/1000/800',
    tags: ['React', 'Socket.IO', 'Express', 'MongoDB'],
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    id: 'proj-3',
    title: 'Data Visualization Dashboard',
    description: 'An analytics dashboard that displays complex data sets through interactive charts and graphs using D3.js.',
    imageUrl: 'https://picsum.photos/seed/project3/1000/800',
    tags: ['React', 'D3.js', 'TypeScript', 'GraphQL'],
    liveUrl: '#',
    codeUrl: '#',
  },
    {
    id: 'proj-4',
    title: 'Project Management Tool',
    description: 'A collaborative tool for teams to manage tasks, track progress, and communicate effectively, inspired by Trello.',
    imageUrl: 'https://picsum.photos/seed/project4/1000/800',
    tags: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    liveUrl: '#',
    codeUrl: '#',
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'cert-1',
    title: 'React - The Complete Guide',
    issuer: 'Udemy',
    date: 'Issued Jun 2023',
    imageUrl: 'https://picsum.photos/seed/cert1/600/400',
    credentialUrl: '#',
  },
  {
    id: 'cert-2',
    title: 'TypeScript for Professionals',
    issuer: 'Coursera',
    date: 'Issued Dec 2022',
    imageUrl: 'https://picsum.photos/seed/cert2/600/400',
    credentialUrl: '#',
  },
];
