
import React from 'react';
import { useAppState } from '../context/AppStateContext';
import { AppSection } from '../types';
import { Button } from './common/Button';

export const Dashboard: React.FC = () => {
  const { setActiveSection } = useAppState();

  const dashboardItems = [
    { title: 'Academic Help', description: 'Access contacts for academic departments, faculty, and admission inquiries.', section: 'student-support' as AppSection },
    { title: 'Counseling Services', description: 'Find support for mental health and personal well-being.', section: 'student-support' as AppSection },
    { title: 'Blood Donor Registration', description: 'Register to be a lifesaver for the community.', section: 'blood-donor-registration' as AppSection },
    { title: 'Emergency Requests', description: 'View and manage critical alerts and help requests.', section: 'emergency-requests' as AppSection },
    { title: 'Housing Listings', description: 'Browse available properties for rent near campus.', section: 'housing-rentals' as AppSection },
    // Removed 'Roommate Finder' section as requested.
    { title: 'AI Student Assistant', description: 'Get instant answers and support from our AI chatbot.', action: () => useAppState().toggleChatbot() },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Welcome to Your Student Hub!</h2>
      <p className="text-lg text-gray-700 mb-12 text-center max-w-2xl mx-auto">
        Your comprehensive platform for academic support, community engagement, and essential services.
        Explore the features below to make your student life easier and more connected.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {dashboardItems.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col justify-between border-t-4 border-blue-500"
          >
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 mb-4 text-sm">{item.description}</p>
            </div>
            {item.section ? (
              <Button
                onClick={() => setActiveSection(item.section)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm font-medium transition duration-200"
              >
                Go to {item.title}
              </Button>
            ) : (
              <Button
                onClick={item.action}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white py-2 px-4 rounded-md text-sm font-medium transition duration-200"
              >
                Open {item.title}
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};