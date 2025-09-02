import React from 'react';
import type { Certificate } from '../types';

const CertificateCard: React.FC<Certificate> = ({ title, issuer, date, imageUrl, credentialUrl }) => {
  const CardContent = () => (
    <div className="bg-secondary rounded-lg shadow-lg overflow-hidden h-full flex flex-col group transition-all duration-300 hover:shadow-accent/20 hover:shadow-2xl hover:scale-[1.02]">
      <div className="relative h-60 overflow-hidden">
        <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold font-display text-light mb-2">{title}</h3>
        <p className="text-accent mb-1">{issuer}</p>
        <p className="text-medium text-sm">{date}</p>
      </div>
    </div>
  );

  if (credentialUrl && credentialUrl !== '#') {
    return (
      <a href={credentialUrl} target="_blank" rel="noopener noreferrer" className="block h-full">
        <CardContent />
      </a>
    );
  }

  return <CardContent />;
};

export default CertificateCard;
