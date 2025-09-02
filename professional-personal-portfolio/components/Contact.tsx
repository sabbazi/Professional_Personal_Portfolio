
import React, { useState } from 'react';
import Section from './Section';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here (e.g., API call).
    console.log({ name, email, message });
    setStatus('Thank you for your message! I will get back to you soon.');
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setStatus(''), 5000);
  };

  return (
    <Section id="contact" title="Get In Touch" className="bg-primary">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-lg text-medium mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out.
        </p>
        <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div>
            <input 
              type="text" 
              placeholder="Your Name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-secondary border border-transparent focus:border-accent rounded-lg p-3 text-light placeholder-medium outline-none transition-all duration-300" 
            />
          </div>
          <div>
            <input 
              type="email" 
              placeholder="Your Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-secondary border border-transparent focus:border-accent rounded-lg p-3 text-light placeholder-medium outline-none transition-all duration-300"
            />
          </div>
          <div>
            <textarea 
              placeholder="Your Message" 
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full bg-secondary border border-transparent focus:border-accent rounded-lg p-3 text-light placeholder-medium outline-none transition-all duration-300 resize-none"
            ></textarea>
          </div>
          <button 
            type="submit" 
            className="w-full px-8 py-3 bg-accent text-light font-semibold rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 hover:bg-blue-500"
          >
            Send Message
          </button>
        </form>
        {status && <p className="mt-4 text-green-400">{status}</p>}
      </div>
    </Section>
  );
};

export default Contact;
