
import React, { useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import { Property, Roommate } from '../types';
import { Input } from './common/Input';
import { Button } from './common/Button';

export const HousingAndRentals: React.FC = () => {
  const { housingListings, roommates, toggleHousingBooking } = useAppState();
  const [priceFilter, setPriceFilter] = useState<string>('');
  const [sizeFilter, setSizeFilter] = useState<string>('');

  const filteredListings = housingListings.filter((listing) => {
    const matchesPrice = priceFilter ? listing.price <= parseFloat(priceFilter) : true;
    const matchesSize = sizeFilter ? listing.sizeSqFt >= parseInt(sizeFilter, 10) : true;
    return matchesPrice && matchesSize;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Housing & Rentals</h2>

      {/* Property Listings */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-12 border-t-4 border-blue-500">
        <h3 className="text-2xl font-semibold text-gray-900 mb-5">Property Listings</h3>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Input
            type="number"
            placeholder="Max Price (e.g., 20000 Tk)"
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="flex-grow"
            aria-label="Max Price Filter"
          />
          <Input
            type="number"
            placeholder="Min Size (sq. ft.)"
            value={sizeFilter}
            onChange={(e) => setSizeFilter(e.target.value)}
            className="flex-grow"
            aria-label="Min Size Filter"
          />
        </div>

        {filteredListings.length === 0 ? (
          <p className="text-gray-600">No properties found matching your criteria.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing: Property) => (
              <div key={listing.id} className="bg-gray-50 rounded-lg shadow-md overflow-hidden relative">
                <img src={listing.imageUrl} alt={listing.title} className="w-full h-48 object-cover" />
                <div className="p-4 flex flex-col justify-between h-auto">
                  <div>
                    <h4 className="font-semibold text-lg text-gray-900 truncate">{listing.title}</h4>
                    <p className="text-blue-600 font-bold mt-1 mb-2">Tk{listing.price}/month</p>
                    <p className="text-sm text-gray-600 mb-1">{listing.sizeSqFt} sq. ft.</p>
                    <p className="text-sm text-gray-600 flex items-center">
                      <svg className="w-4 h-4 mr-1 text-gray-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
                      {listing.location}
                    </p>
                  </div>
                  <div key={listing.id + '-booking-controls'} className="mt-4"> {/* Added unique key here */}
                    <Button
                      onClick={() => toggleHousingBooking(listing.id)}
                      className={`w-full text-white py-2 px-4 rounded-md text-sm font-medium ${
                        listing.bookingStatus === 'available'
                          ? 'bg-green-600 hover:bg-green-700'
                          : 'bg-red-600 hover:bg-red-700'
                      }`}
                    >
                      {listing.bookingStatus === 'available' ? 'Book Now' : 'Cancel Booking'}
                    </Button>
                  </div>
                </div>
                {listing.bookingStatus === 'booked' && (
                  <div className="absolute inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center rounded-lg">
                    <span className="text-white text-3xl font-bold tracking-wider opacity-90 rotate-[-15deg]">BOOKED</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Roommate Finder */}
      <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-teal-500">
        <h3 className="text-2xl font-semibold text-gray-900 mb-5">Roommate Finder</h3>

        {roommates.length === 0 ? (
          <p className="text-gray-600">No roommates looking yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {roommates.map((roommate: Roommate) => (
              <div key={roommate.id} className="bg-gray-50 rounded-lg shadow-md p-5 text-center">
                <img
                  src={roommate.imageUrl}
                  alt={roommate.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-2 border-teal-400"
                />
                <h4 className="font-semibold text-xl text-gray-900 mb-1">{roommate.name}</h4>
                <p className="text-sm text-gray-700">{roommate.age} | {roommate.gender}</p>
                <p className="text-xs text-gray-500 mb-3 italic">"Looking for: {roommate.lookingFor}"</p>
                {roommate.contact && (
                  <p className="flex items-center justify-center text-sm text-gray-600 mb-3">
                    <svg className="w-4 h-4 mr-1 text-gray-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06L6.22 10.272a1 1 0 00-.215 1.015l1.832 3.865a1 1 0 001.444.172l2.36-1.896a1 1 0 00.34-.694l.74-4.435a1 1 0 01.986-.836H17a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V3z"></path></svg>
                    <a href={`tel:${roommate.contact.replace(/[\s()-]/g, '')}`} className="text-blue-600 hover:underline">{roommate.contact}</a>
                  </p>
                )}
                <div className="flex flex-wrap justify-center gap-2">
                  {roommate.interests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="bg-teal-100 text-teal-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};