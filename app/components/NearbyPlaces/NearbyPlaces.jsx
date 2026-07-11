"use client";
import React, { useState, memo } from 'react';
import { MapPin, Star, Coffee, Bed, CircleParking } from 'lucide-react';

const NearbyPlaces = memo(({ nearbyPlaces }) => {
  const [activeTab, setActiveTab] = useState('parking');

  if (!nearbyPlaces) return null;

  const tabs = [
    { id: 'parking', label: 'Parking', icon: CircleParking },
    { id: 'restaurant', label: 'Food', icon: Coffee },
    { id: 'lodging', label: 'Hotels', icon: Bed },
  ];

  const currentPlaces = nearbyPlaces[activeTab] || [];

  return (
    <div className="bg-white brutal-border p-6 brutal-shadow brutal-hover transition-colors">
      <h3 className="text-xl font-black text-black mb-6 flex items-center uppercase italic tracking-tighter">
        <MapPin className="w-6 h-6 mr-2 text-black fill-white" /> Amenities
      </h3>

      <div role="tablist" aria-label="Nearby Places Categories" className="flex border-2 border-black divide-x-2 divide-black mb-6 brutal-shadow-sm">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-xs uppercase font-black transition-all ${isActive ? 'bg-[#ffc900] text-black' : 'bg-white text-black hover:bg-[#ff90e8]'
                }`}
            >
              <Icon className="w-4 h-4 stroke-[3px] text-black" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="space-y-4 min-h-[200px]">
        {currentPlaces.length === 0 ? (
          <p className="text-center font-black text-black opacity-50 py-12 text-sm uppercase">Nothing found here!</p>
        ) : (
          currentPlaces.map((place, idx) => (
            <div key={idx} className="flex flex-col p-4 border-2 border-black hover:transform hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all bg-white shadow-[2px_2px_0_0_#000]">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-black text-black text-sm uppercase line-clamp-1 flex-1 pr-2">{place.name}</h4>
                {place.opening_hours?.open_now ? (
                  <span className="text-[10px] uppercase font-black border border-black bg-[#00f5d4] text-black px-2 py-0.5">Open</span>
                ) : (
                  <span className="text-[10px] uppercase font-black border border-black bg-[#ff90e8] text-black px-2 py-0.5">Closed</span>
                )}
              </div>
              <p className="text-xs font-bold text-black opacity-70 mb-2 line-clamp-1">{place.vicinity}</p>
              <div className="flex items-center gap-1 text-xs font-black text-black">
                <Star className="w-3 h-3 text-black fill-black" />
                {place.rating || 'N/A'}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
});

NearbyPlaces.displayName = 'NearbyPlaces';
export default NearbyPlaces;
