
import React from 'react';
import { useAppState } from '../context/AppStateContext';
import { Button } from './common/Button';

export const EmergencyRequestFeed: React.FC = () => {
  const { emergencyRequests, resolveEmergencyRequest } = useAppState();

  const pendingRequests = emergencyRequests.filter(req => req.status === 'pending');
  const resolvedRequests = emergencyRequests.filter(req => req.status === 'resolved');

  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Emergency & Blood Services</h2>

      {/* Emergency Request Feed */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8 border-t-4 border-red-600 max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold text-gray-900 mb-5 flex items-center">
          <svg className="w-7 h-7 mr-2 text-red-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.542 2.766-1.542 3.532 0l2.57 5.15c.766 1.543-.306 3.3-2.091 3.3H7.777c-1.785 0-2.857-1.757-2.09-3.3l2.571-5.15z" clipRule="evenodd"></path>
            <path fillRule="evenodd" d="M12.31 11.233A6.996 6.996 0 0110 18a6.996 6.996 0 01-2.31-6.767A4.996 4.996 0 015 11h10a4.996 4.996 0 01-2.69 1.233z" clipRule="evenodd"></path>
          </svg>
          Emergency Requests
        </h3>

        {pendingRequests.length === 0 && resolvedRequests.length === 0 ? (
          <p className="text-gray-600">No emergency requests at this time.</p>
        ) : (
          <div className="space-y-4">
            {pendingRequests.length > 0 && (
              <div className="border border-yellow-400 bg-yellow-50 p-4 rounded-md">
                <h4 className="font-semibold text-lg text-yellow-800 mb-2">Pending Requests</h4>
                {pendingRequests.map((request) => (
                  <div key={request.id} className="bg-white p-4 rounded-md shadow-sm mb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div>
                      <p className="font-medium text-gray-800">{request.message}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(request.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <Button
                      onClick={() => resolveEmergencyRequest(request.id)}
                      className="mt-3 sm:mt-0 bg-green-600 hover:bg-green-700 text-white py-1 px-3 rounded-md text-sm transition duration-200"
                    >
                      Mark as Resolved
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {resolvedRequests.length > 0 && (
              <div className="border border-gray-300 bg-gray-50 p-4 rounded-md">
                <h4 className="font-semibold text-lg text-gray-800 mb-2">Resolved Requests</h4>
                {resolvedRequests.map((request) => (
                  <div key={request.id} className="bg-gray-100 p-4 rounded-md shadow-sm mb-3 opacity-80">
                    <p className="font-medium text-gray-600">{request.message}</p>
                    <p className="text-sm text-gray-500">
                      Resolved on: {new Date(request.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
