import React, { useState, useEffect } from 'react';
import { adminConfig } from '../config';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Reset state when modal opens/closes
    if (!isOpen) {
      setPassword('');
      setError('');
    }
  }, [isOpen]);
  
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === adminConfig.password) {
      onLoginSuccess();
    } else {
      setError('Incorrect password. Please try again.');
      setPassword(''); // Clear password field on error
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-secondary text-light w-full max-w-sm rounded-lg shadow-2xl flex flex-col p-8"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <h2 className="text-2xl font-bold font-display text-center mb-6">Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input 
              type="password" 
              placeholder="Enter Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              className="w-full bg-primary border border-transparent focus:border-accent rounded-lg p-3 text-light placeholder-medium outline-none transition-all duration-300" 
            />
            {error && <p className="text-red-400 text-sm text-center">{error}</p>}
          </div>
          <div className="flex justify-between items-center mt-6 space-x-4">
            <button 
              type="button" 
              onClick={onClose}
              className="w-full bg-primary px-6 py-2 rounded-lg hover:bg-opacity-80 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="w-full px-6 py-2 bg-accent text-light font-semibold rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105 hover:bg-blue-500"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginModal;