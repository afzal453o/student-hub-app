
import React from 'react';
import { useAppState } from '../context/AppStateContext';
import { AppSection } from '../types';
import { Button } from './common/Button';

interface NavbarProps {
  onEmergencyClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onEmergencyClick }) => {
  const { activeSection, setActiveSection, toggleChatbot } = useAppState();

  const navItems: { label: string; section: AppSection }[] = [
    { label: 'Dashboard', section: 'dashboard' },
    { label: 'Student Support', section: 'student-support' },
    { label: 'Blood Donors', section: 'blood-donor-registration' },
    { label: 'Emergency', section: 'emergency-requests' },
    { label: 'Housing & Rentals', section: 'housing-rentals' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-700 to-teal-500 text-white shadow-lg p-4 flex flex-col md:flex-row items-center justify-between">
      <div className="flex items-center mb-2 md:mb-0">
        <h1 className="text-2xl font-bold tracking-tight">Student Hub</h1>
      </div>
      <div className="flex flex-wrap justify-center md:justify-end gap-2 md:gap-4">
        {navItems.map((item) => (
          <button
            key={item.section}
            onClick={() => setActiveSection(item.section)}
            className={`px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200
                        ${activeSection === item.section ? 'bg-white text-blue-700' : 'hover:bg-blue-600 hover:text-white'}`}
          >
            {item.label}
          </button>
        ))}
        <Button
          onClick={onEmergencyClick}
          className="bg-red-600 hover:bg-red-700 focus:ring-red-500 text-white px-3 py-1 text-sm font-medium"
        >
          Panic Button
        </Button>
        <Button
          onClick={toggleChatbot}
          className="bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 text-white px-3 py-1 text-sm font-medium"
        >
          AI Chatbot
        </Button>
      </div>
    </nav>
  );
};
