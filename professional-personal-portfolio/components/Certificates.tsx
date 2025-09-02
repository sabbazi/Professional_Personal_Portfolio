import React, { useContext } from 'react';
import Section from './Section';
import CertificateCard from './CertificateCard';
import { ContentContext } from '../contexts/ContentContext';

const Certificates: React.FC = () => {
  const { certificates } = useContext(ContentContext);

  return (
    <Section id="certificates" title="My Certificates" className="bg-primary">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
        {certificates.map((certificate, index) => (
          <div key={certificate.id} className="animate-fade-in-up" style={{ animationDelay: `${0.2 * (index + 2)}s` }}>
            <CertificateCard {...certificate} />
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Certificates;
