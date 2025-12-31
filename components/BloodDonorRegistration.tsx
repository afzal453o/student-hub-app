
import React, { useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import { Input } from './common/Input';
import { Button } from './common/Button';

export const BloodDonorRegistration: React.FC = () => {
  const { donors, addDonor } = useAppState();
  const [name, setName] = useState<string>('');
  const [bloodType, setBloodType] = useState<string>('');
  const [contact, setContact] = useState<string>('');
  const [lastDonationDate, setLastDonationDate] = useState<string>('');
  const [formMessage, setFormMessage] = useState<string>('');

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && bloodType && contact) {
      addDonor({ name, bloodType, contact, lastDonationDate });
      setName('');
      setBloodType('');
      setContact('');
      setLastDonationDate('');
      setFormMessage('Thank you for registering to be a blood donor!');
      setTimeout(() => setFormMessage(''), 3000);
    } else {
      setFormMessage('Please fill in all required fields.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Blood Donor Services</h2>

      {/* Donor Registration Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8 border-t-4 border-red-600 max-w-2xl mx-auto">
        <h3 className="text-2xl font-semibold text-gray-900 mb-5">Register as a Donor</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              required
            />
          </div>
          <div>
            <label htmlFor="bloodType" className="block text-sm font-medium text-gray-700 mb-1">
              Blood Type
            </label>
            <select
              id="bloodType"
              value={bloodType}
              onChange={(e) => setBloodType(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md shadow-sm appearance-none"
              required
            >
              <option value="" className="bg-gray-800">Select Blood Type</option>
              {bloodTypes.map((type) => (
                <option key={type} value={type} className="bg-gray-800">{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
              Contact Information (Email/Phone)
            </label>
            <Input
              id="contact"
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="john.doe@example.com or 555-123-4567"
              required
            />
          </div>
          <div>
            <label htmlFor="lastDonationDate" className="block text-sm font-medium text-gray-700 mb-1">
              Last Donation Date (Optional)
            </label>
            <Input
              id="lastDonationDate"
              type="date"
              value={lastDonationDate}
              onChange={(e) => setLastDonationDate(e.target.value)}
            />
          </div>
          {formMessage && (
            <p className={`text-sm ${formMessage.includes('Error') ? 'text-red-500' : 'text-green-600'}`}>
              {formMessage}
            </p>
          )}
          <Button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-md text-base font-semibold transition duration-200"
          >
            Register
          </Button>
        </form>
      </div>

      {/* List of Registered Donors */}
      <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-red-600 max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold text-gray-900 mb-5">Registered Donors ({donors.length})</h3>
        {donors.length === 0 ? (
          <p className="text-gray-600">No donors registered yet. Be the first!</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Blood Type
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Donation
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {donors.map((donor) => (
                  <tr key={donor.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{donor.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{donor.bloodType}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{donor.contact}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {donor.lastDonationDate || 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
