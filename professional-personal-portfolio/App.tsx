import React, { useRef, useEffect, useContext, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import AdminLoginModal from './components/AdminLoginModal';
import { ContentContext } from './contexts/ContentContext';

const App: React.FC = () => {
  const { personalInfo } = useContext(ContentContext);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminPanelOpen, setAdminPanelOpen] = useState(false);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  
  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const certificatesRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = `${personalInfo.name} | ${personalInfo.title}`;
  }, [personalInfo]);

  const handleLoginSuccess = () => {
    setIsAdmin(true);
    setLoginModalOpen(false);
    alert('Admin login successful!');
  };

  const navLinks = [
    { name: 'Home', ref: homeRef },
    { name: 'About', ref: aboutRef },
    { name: 'Skills', ref: skillsRef },
    { name: 'Projects', ref: projectsRef },
    { name: 'Certificates', ref: certificatesRef },
    { name: 'Contact', ref: contactRef },
  ];

  return (
    <div className="bg-primary text-light font-sans antialiased">
      <Header navLinks={navLinks} />
      <main>
        <div ref={homeRef}>
          <Hero aboutRef={aboutRef} />
        </div>
        <div ref={aboutRef}>
          <About />
        </div>
        <div ref={skillsRef}>
          <Skills />
        </div>
        <div ref={projectsRef}>
          <Projects />
        </div>
        <div ref={certificatesRef}>
          <Certificates />
        </div>
        <div ref={contactRef}>
          <Contact />
        </div>
      </main>
      <Footer 
        isAdmin={isAdmin}
        onAdminLogin={() => setLoginModalOpen(true)}
        onOpenAdminPanel={() => setAdminPanelOpen(true)}
      />
      {isAdmin && (
        <AdminPanel 
          isOpen={isAdminPanelOpen}
          onClose={() => setAdminPanelOpen(false)}
        />
      )}
      <AdminLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default App;
