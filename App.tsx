
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { StudentSupportHub } from './components/StudentSupportHub';
import { BloodDonorRegistration } from './components/BloodDonorRegistration';
import { EmergencyRequestFeed } from './components/EmergencyRequestFeed';
import { HousingAndRentals } from './components/HousingAndRentals';
import { AIChatbot } from './components/AIChatbot';
import { useAppState } from './context/AppStateContext';

const App: React.FC = () => {
  const { activeSection, isChatbotOpen, toggleChatbot, addEmergencyRequest } = useAppState();

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'student-support':
        return <StudentSupportHub />;
      case 'blood-donor-registration':
        return <BloodDonorRegistration />;
      case 'emergency-requests':
        return <EmergencyRequestFeed />;
      case 'housing-rentals':
        return <HousingAndRentals />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar onEmergencyClick={() => addEmergencyRequest('Panic button triggered!')} />
      <main className="flex-grow p-4 md:p-8 pt-24"> {/* Increased padding-top for better spacing from navbar */}
        {renderSection()}
      </main>
      <AIChatbot isOpen={isChatbotOpen} onClose={toggleChatbot} />
    </div>
  );
};

export default App;
