
import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { AppState, AppContextType, Donor, EmergencyRequest, Message, AppSection } from '../types';
import { DUMMY_HOUSING_LISTINGS, DUMMY_ROOMMATES } from '../constants';

const AppStateContext = createContext<AppContextType | undefined>(undefined);

interface AppStateProviderProps {
  children: ReactNode;
}

export const AppStateProvider: React.FC<AppStateProviderProps> = ({ children }) => {
  const [state, setState] = useState<AppState>({
    activeSection: 'dashboard',
    isChatbotOpen: false,
    donors: [],
    emergencyRequests: [],
    housingListings: DUMMY_HOUSING_LISTINGS, // Already initialized with bookingStatus
    roommates: DUMMY_ROOMMATES,
    chatMessages: [],
  });

  const setActiveSection = useCallback((section: AppSection) => {
    setState((prevState) => ({ ...prevState, activeSection: section }));
  }, []);

  const toggleChatbot = useCallback(() => {
    setState((prevState) => ({ ...prevState, isChatbotOpen: !prevState.isChatbotOpen }));
  }, []);

  const addDonor = useCallback((donor: Omit<Donor, 'id'>) => {
    const newDonor: Donor = { ...donor, id: Date.now().toString() };
    setState((prevState) => ({
      ...prevState,
      donors: [...prevState.donors, newDonor],
    }));
  }, []);

  const addEmergencyRequest = useCallback((message: string) => {
    const newRequest: EmergencyRequest = {
      id: Date.now().toString(),
      message,
      timestamp: new Date(),
      status: 'pending',
    };
    setState((prevState) => ({
      ...prevState,
      emergencyRequests: [newRequest, ...prevState.emergencyRequests], // New requests at the top
    }));
  }, []);

  const resolveEmergencyRequest = useCallback((id: string) => {
    setState((prevState) => ({
      ...prevState,
      emergencyRequests: prevState.emergencyRequests.map((req) =>
        req.id === id ? { ...req, status: 'resolved' } : req
      ),
    }));
  }, []);

  const addChatMessage = useCallback((message: Message) => {
    setState((prevState) => ({
      ...prevState,
      chatMessages: [...prevState.chatMessages, message],
    }));
  }, []);

  const clearChatMessages = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      chatMessages: [],
    }));
  }, []);

  // Refactored functions for housing booking
  const toggleHousingBooking = useCallback((id: string) => {
    setState((prevState) => {
      const updatedListings = prevState.housingListings.map((listing) => {
        if (listing.id === id) {
          const newStatus = listing.bookingStatus === 'available' ? 'booked' : 'available';
          return { ...listing, bookingStatus: newStatus };
        }
        return listing;
      });
      return { ...prevState, housingListings: updatedListings };
    });
  }, [setState]);

  const contextValue = {
    ...state,
    setActiveSection,
    toggleChatbot,
    addDonor,
    addEmergencyRequest,
    resolveEmergencyRequest,
    addChatMessage,
    clearChatMessages,
    toggleHousingBooking, // Changed to toggle
  };

  return <AppStateContext.Provider value={contextValue}>{children}</AppStateContext.Provider>;
};

export const useAppState = (): AppContextType => {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
