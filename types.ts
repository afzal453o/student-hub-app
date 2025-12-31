
export interface Donor {
  id: string;
  name: string;
  bloodType: string;
  contact: string;
  lastDonationDate?: string;
}

export interface EmergencyRequest {
  id: string;
  message: string;
  timestamp: Date;
  status: 'pending' | 'resolved';
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  sizeSqFt: number;
  location: string;
  imageUrl: string;
  bookingStatus: 'available' | 'booked'; // Added for booking functionality
}

export interface Roommate {
  id: string;
  name: string;
  age: number;
  gender: string;
  interests: string[];
  lookingFor: string;
  imageUrl: string;
  contact?: string; // Added for phone number
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'gemini';
  timestamp: Date;
}

export type AppSection =
  | 'dashboard'
  | 'student-support'
  | 'blood-donor-registration'
  | 'emergency-requests'
  | 'housing-rentals';

export interface AppState {
  activeSection: AppSection;
  isChatbotOpen: boolean;
  donors: Donor[];
  emergencyRequests: EmergencyRequest[];
  housingListings: Property[];
  roommates: Roommate[];
  chatMessages: Message[];
}

export interface AppContextType extends AppState {
  setActiveSection: (section: AppSection) => void;
  toggleChatbot: () => void;
  addDonor: (donor: Omit<Donor, 'id'>) => void;
  addEmergencyRequest: (message: string) => void;
  resolveEmergencyRequest: (id: string) => void;
  addChatMessage: (message: Message) => void;
  clearChatMessages: () => void;
  toggleHousingBooking: (id: string) => void; // Changed to toggle
}
