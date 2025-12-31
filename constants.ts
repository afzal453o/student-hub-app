
import { Property, Roommate } from './types';

export const GEMINI_MODEL_NAME = 'gemini-flash-latest';

export const DUMMY_HOUSING_LISTINGS: Property[] = [
  {
    id: 'prop1',
    title: '5-Floor Building Studio',
    description: 'A cozy studio apartment on the 3rd floor of a 5-story building near campus. Fully furnished.',
    price: 12000, // Tk
    sizeSqFt: 450,
    location: 'Mirpur - 2, House #22',
    imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // 5-floor building
    bookingStatus: 'available',
  },
  {
    id: 'prop2',
    title: '6-Floor Apartment (2-Bedroom)',
    description: 'Spacious 2-bedroom apartment on the 4th floor of a modern 6-story building. Ideal for sharing.',
    price: 28000, // Tk
    sizeSqFt: 800,
    location: 'Dhanmondi, Road #5',
    imageUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // 6-floor building
    bookingStatus: 'available',
  },
  {
    id: 'prop3',
    title: '10-Floor Loft Apartment',
    description: 'Modern 1-bedroom loft on the 7th floor of a 10-story building. High ceilings, walking distance to amenities.',
    price: 18000, // Tk
    sizeSqFt: 600,
    location: 'Uttara, Sector #7',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // 10-floor building
    bookingStatus: 'available',
  },
  {
    id: 'prop4',
    title: '20-Floor High-Rise Flat (4 Beds)',
    description: 'Large 4-bedroom flat on the 15th floor of a premium 20-story residential tower with communal areas.',
    price: 35000, // Tk
    sizeSqFt: 1500,
    location: 'Gulshan 1',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // 20-floor high-rise
    bookingStatus: 'available',
  },
  {
    id: 'prop5',
    title: '7-Floor Apartment (1-Bedroom)',
    description: 'Comfortable 1-bedroom apartment on the 7th floor of a 7-story building. Great views and modern amenities.',
    price: 22000, // Tk
    sizeSqFt: 650,
    location: 'Mirpur 10, Road #12',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // 7-floor building
    bookingStatus: 'available',
  },
  {
    id: 'prop6',
    title: '4-Floor Building Flat (2 Beds)',
    description: 'Spacious 2-bedroom flat on the 4th floor of a 4-story building. Cozy and affordable near campus.',
    price: 15000, // Tk
    sizeSqFt: 550,
    location: 'Mirpur 12, Block #C',
    imageUrl: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // 4-floor building
    bookingStatus: 'available',
  },
];

export const DUMMY_ROOMMATES: Roommate[] = [
  {
    id: 'rm1',
    name: 'Rahim Khan',
    age: 21,
    gender: 'Male',
    interests: ['Gaming', 'Hiking', 'Cooking'],
    lookingFor: 'Clean, respectful roommate for a 2BHK.',
    imageUrl: 'https://picsum.photos/100/100?random=11', // Generic young man image
    contact: '+8801712345678', // Demo phone number
  },
  {
    id: 'rm2',
    name: 'Fatema Begum',
    age: 20,
    gender: 'Female',
    interests: ['Reading', 'Yoga', 'Coffee'],
    lookingFor: 'Female roommate for a quiet study environment.',
    imageUrl: 'https://picsum.photos/100/100?random=12', // Generic young woman image
    contact: '+8801823456789', // Demo phone number
  },
  {
    id: 'rm3',
    name: 'Kamal Ahmed',
    age: 22,
    gender: 'Male',
    interests: ['Sports', 'Movies', 'Music'],
    lookingFor: 'Roommate who enjoys social activities but respects privacy.',
    imageUrl: 'https://picsum.photos/100/100?random=13', // Generic young man image
    contact: '+8801934567890', // Demo phone number
  },
  {
    id: 'rm4',
    name: 'Nusrat Jahan',
    age: 19,
    gender: 'Female',
    interests: ['Art', 'Photography', 'Travel'],
    lookingFor: 'Creative and tidy roommate for shared apartment.',
    imageUrl: 'https://picsum.photos/100/100?random=14', // Generic young woman image
    contact: '+8801645678901', // Demo phone number
  },
];