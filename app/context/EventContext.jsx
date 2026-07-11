"use client";

import React, { createContext, useContext, useState } from 'react';

const EventContext = createContext();

export function EventProvider({ children }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [travelData, setTravelData] = useState(null);
  const [nearbyPlaces, setNearbyPlaces] = useState(null);
  const [geminiBriefing, setGeminiBriefing] = useState('');

  return (
    <EventContext.Provider value={{
      selectedEvent, setSelectedEvent,
      weatherData, setWeatherData,
      travelData, setTravelData,
      nearbyPlaces, setNearbyPlaces,
      geminiBriefing, setGeminiBriefing
    }}>
      {children}
    </EventContext.Provider>
  );
}

export function useEvent() {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error('useEvent must be used within an EventProvider');
  }
  return context;
}
