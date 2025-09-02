import React, { useContext, useState, useEffect } from 'react';
import { ContentContext } from '../contexts/ContentContext';
import type { Project, Skill, Certificate } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const { 
    personalInfo, projects, skills, certificates, 
    setPersonalInfo, setProjects, setSkills, setCertificates 
  } = useContext(ContentContext);
  
  const [activeTab, setActiveTab] = useState('info');
  const [infoData, setInfoData] = useState(personalInfo);
  const [projectsData, setProjectsData] = useState(projects);
  const [skillsData, setSkillsData] = useState(skills);
  const [certificatesData, setCertificatesData] = useState(certificates);

  useEffect(() => {
    if (isOpen) {
      setInfoData(personalInfo);
      setProjectsData(projects);
      setSkillsData(skills);
      setCertificatesData(certificates);
    }
  }, [isOpen, personalInfo, projects, skills, certificates]);

  if (!isOpen) return null;

  const handleInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, ...keys: string[]) => {
    const value = e.target.value;
    setInfoData(prev => {
      const current = JSON.parse(JSON.stringify(prev));
      let nested = current;
      for (let i = 0; i < keys.length - 1; i++) {
        nested = nested[keys[i]];
      }
      nested[keys[keys.length - 1]] = value;
      return current;
    });
  };

  const handleProjectChange = (id: string, field: keyof Project, value: any) => {
    setProjectsData(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
  };
  
  const handleProjectTagsChange = (id: string, value: string) => {
    const tags = value.split(',').map(tag => tag.trim()).filter(Boolean);
    handleProjectChange(id, 'tags', tags);
  };
  
  const addProject = () => {
    setProjectsData(prev => [...prev, {
      id: `proj-${Date.now()}`,
      title: 'New Project',
      description: '',
      imageUrl: `https://picsum.photos/seed/${Date.now()}/1000/800`,
      tags: [],
      liveUrl: '',
      codeUrl: '',
    }]);
  };
  
  const deleteProject = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjectsData(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleCertificateChange = (id: string, field: keyof Certificate, value: any) => {
    setCertificatesData(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const addCertificate = () => {
    setCertificatesData(prev => [...prev, {
      id: `cert-${Date.now()}`,
      title: 'New Certificate',
      issuer: '',
      date: '',
      imageUrl: `https://picsum.photos/seed/${Date.now()}/600/400`,
      credentialUrl: '',
    }]);
  };

  const deleteCertificate = (id: string) => {
    if (window.confirm('Are you sure you want to delete this certificate?')) {
      setCertificatesData(prev => prev.filter(c => c.id !== id));
    }
  };

  const addSkill = () => {
    const name = window.prompt("Enter skill name:");
    if (name) {
      setSkillsData(prev => [...prev, { id: `skill-${Date.now()}`, name, icon: '✨' }]);
    }
  };

  const deleteSkill = (id: string) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      setSkillsData(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleSave = () => {
    setPersonalInfo(infoData);
    setProjects(projectsData);
    setSkills(skillsData);
    setCertificates(certificatesData);
    onClose();
    alert('Changes saved!');
  };

  const renderInfoTab = () => (
    <div className="space-y-4">
      <h3 className="text-xl font-bold">Personal Info</h3>
      <input type="text" value={infoData.name} onChange={(e) => handleInfoChange(e, 'name')} placeholder="Name" className="w-full bg-primary p-2 rounded border border-secondary" />
      <input type="text" value={infoData.title} onChange={(e) => handleInfoChange(e, 'title')} placeholder="Title" className="w-full bg-primary p-2 rounded border border-secondary" />
      
      <h3 className="text-xl font-bold mt-6">Hero Section</h3>
      <input type="text" value={infoData.hero.greeting} onChange={(e) => handleInfoChange(e, 'hero', 'greeting')} placeholder="Greeting" className="w-full bg-primary p-2 rounded border border-secondary" />
      <input type="text" value={infoData.hero.name} onChange={(e) => handleInfoChange(e, 'hero', 'name')} placeholder="Hero Name" className="w-full bg-primary p-2 rounded border border-secondary" />
      <input type="text" value={infoData.hero.headline} onChange={(e) => handleInfoChange(e, 'hero', 'headline')} placeholder="Headline" className="w-full bg-primary p-2 rounded border border-secondary" />
      <textarea value={infoData.hero.subheadline} onChange={(e) => handleInfoChange(e, 'hero', 'subheadline')} placeholder="Subheadline" className="w-full bg-primary p-2 rounded border border-secondary h-24 resize-none"></textarea>
      
      <h3 className="text-xl font-bold mt-6">About Section</h3>
      <input type="text" value={infoData.about.imageUrl} onChange={(e) => handleInfoChange(e, 'about', 'imageUrl')} placeholder="Image URL" className="w-full bg-primary p-2 rounded border border-secondary" />
      <textarea value={infoData.about.p1} onChange={(e) => handleInfoChange(e, 'about', 'p1')} placeholder="Paragraph 1" className="w-full bg-primary p-2 rounded border border-secondary h-24 resize-none"></textarea>
      <textarea value={infoData.about.p2} onChange={(e) => handleInfoChange(e, 'about', 'p2')} placeholder="Paragraph 2" className="w-full bg-primary p-2 rounded border border-secondary h-24 resize-none"></textarea>
      <textarea value={infoData.about.p3} onChange={(e) => handleInfoChange(e, 'about', 'p3')} placeholder="Paragraph 3" className="w-full bg-primary p-2 rounded border border-secondary h-24 resize-none"></textarea>
      
      <h3 className="text-xl font-bold mt-6">Socials</h3>
      <input type="text" value={infoData.socials.github} onChange={(e) => handleInfoChange(e, 'socials', 'github')} placeholder="GitHub URL" className="w-full bg-primary p-2 rounded border border-secondary" />
      <input type="text" value={infoData.socials.linkedin} onChange={(e) => handleInfoChange(e, 'socials', 'linkedin')} placeholder="LinkedIn URL" className="w-full bg-primary p-2 rounded border border-secondary" />
      <input type="text" value={infoData.socials.twitter} onChange={(e) => handleInfoChange(e, 'socials', 'twitter')} placeholder="Twitter URL" className="w-full bg-primary p-2 rounded border border-secondary" />
    </div>
  );

  const renderProjectsTab = () => (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">Projects</h3>
        <button onClick={addProject} className="bg-accent text-light px-4 py-2 rounded-lg hover:bg-blue-500">Add Project</button>
      </div>
      <div className="space-y-6">
        {projectsData.map(project => (
          <div key={project.id} className="bg-primary p-4 rounded-lg border border-secondary">
            <input type="text" value={project.title} onChange={(e) => handleProjectChange(project.id, 'title', e.target.value)} placeholder="Project Title" className="w-full bg-secondary p-2 rounded mb-2" />
            <textarea value={project.description} onChange={(e) => handleProjectChange(project.id, 'description', e.target.value)} placeholder="Description" className="w-full bg-secondary p-2 rounded mb-2 h-20 resize-none"></textarea>
            <input type="text" value={project.imageUrl} onChange={(e) => handleProjectChange(project.id, 'imageUrl', e.target.value)} placeholder="Image URL" className="w-full bg-secondary p-2 rounded mb-2" />
            <input type="text" value={project.tags.join(', ')} onChange={(e) => handleProjectTagsChange(project.id, e.target.value)} placeholder="Tags (comma-separated)" className="w-full bg-secondary p-2 rounded mb-2" />
            <input type="text" value={project.liveUrl || ''} onChange={(e) => handleProjectChange(project.id, 'liveUrl', e.target.value)} placeholder="Live URL" className="w-full bg-secondary p-2 rounded mb-2" />
            <input type="text" value={project.codeUrl || ''} onChange={(e) => handleProjectChange(project.id, 'codeUrl', e.target.value)} placeholder="Code URL" className="w-full bg-secondary p-2 rounded mb-2" />
            <button onClick={() => deleteProject(project.id)} className="text-red-500 hover:text-red-400 mt-2">Delete Project</button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCertificatesTab = () => (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">Certificates</h3>
        <button onClick={addCertificate} className="bg-accent text-light px-4 py-2 rounded-lg hover:bg-blue-500">Add Certificate</button>
      </div>
      <div className="space-y-6">
        {certificatesData.map(cert => (
          <div key={cert.id} className="bg-primary p-4 rounded-lg border border-secondary">
            <input type="text" value={cert.title} onChange={(e) => handleCertificateChange(cert.id, 'title', e.target.value)} placeholder="Certificate Title" className="w-full bg-secondary p-2 rounded mb-2" />
            <input type="text" value={cert.issuer} onChange={(e) => handleCertificateChange(cert.id, 'issuer', e.target.value)} placeholder="Issuer" className="w-full bg-secondary p-2 rounded mb-2" />
            <input type="text" value={cert.date} onChange={(e) => handleCertificateChange(cert.id, 'date', e.target.value)} placeholder="Date (e.g., Issued Jun 2023)" className="w-full bg-secondary p-2 rounded mb-2" />
            <input type="text" value={cert.imageUrl} onChange={(e) => handleCertificateChange(cert.id, 'imageUrl', e.target.value)} placeholder="Image URL" className="w-full bg-secondary p-2 rounded mb-2" />
            <input type="text" value={cert.credentialUrl || ''} onChange={(e) => handleCertificateChange(cert.id, 'credentialUrl', e.target.value)} placeholder="Credential URL" className="w-full bg-secondary p-2 rounded mb-2" />
            <button onClick={() => deleteCertificate(cert.id)} className="text-red-500 hover:text-red-400 mt-2">Delete Certificate</button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSkillsTab = () => (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">Skills</h3>
        <button onClick={addSkill} className="bg-accent text-light px-4 py-2 rounded-lg hover:bg-blue-500">Add Skill</button>
      </div>
      <div className="space-y-2">
        {skillsData.map(skill => (
          <div key={skill.id} className="flex justify-between items-center bg-primary p-2 rounded-lg border border-secondary">
            <span>{skill.name}</span>
            <button onClick={() => deleteSkill(skill.id)} className="text-red-500 hover:text-red-400 text-sm">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-secondary text-light w-full max-w-4xl h-[90vh] rounded-lg shadow-2xl flex flex-col">
        <div className="flex justify-between items-center p-4 border-b border-primary">
          <h2 className="text-2xl font-bold font-display">Edit Website Content</h2>
          <button onClick={onClose} className="text-2xl hover:text-accent">&times;</button>
        </div>
        
        <div className="flex flex-grow overflow-hidden">
          <aside className="w-1/4 border-r border-primary p-4">
            <nav className="flex flex-col space-y-2">
              <button onClick={() => setActiveTab('info')} className={`w-full text-left p-2 rounded transition-colors ${activeTab === 'info' ? 'bg-accent' : 'hover:bg-primary'}`}>Personal Info</button>
              <button onClick={() => setActiveTab('projects')} className={`w-full text-left p-2 rounded transition-colors ${activeTab === 'projects' ? 'bg-accent' : 'hover:bg-primary'}`}>Projects</button>
              <button onClick={() => setActiveTab('certificates')} className={`w-full text-left p-2 rounded transition-colors ${activeTab === 'certificates' ? 'bg-accent' : 'hover:bg-primary'}`}>Certificates</button>
              <button onClick={() => setActiveTab('skills')} className={`w-full text-left p-2 rounded transition-colors ${activeTab === 'skills' ? 'bg-accent' : 'hover:bg-primary'}`}>Skills</button>
            </nav>
          </aside>
          
          <main className="w-3/4 p-6 overflow-y-auto">
            {activeTab === 'info' && renderInfoTab()}
            {activeTab === 'projects' && renderProjectsTab()}
            {activeTab === 'certificates' && renderCertificatesTab()}
            {activeTab === 'skills' && renderSkillsTab()}
          </main>
        </div>

        <div className="flex justify-end p-4 border-t border-primary space-x-4">
          <button onClick={onClose} className="bg-primary px-6 py-2 rounded-lg hover:bg-opacity-80 transition-colors">Cancel</button>
          <button onClick={handleSave} className="bg-accent text-light px-6 py-2 rounded-lg hover:bg-blue-500 transition-colors">Save Changes</button>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
