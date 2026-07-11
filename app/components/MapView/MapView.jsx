"use client";
import React, { useEffect, useRef, useState } from 'react';

export default function MapView({ eventName, venueLat, venueLng, route }) {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!venueLat || !venueLng || !window.google) return;
    
    let isMounted = true;
    const venuePos = { lat: venueLat, lng: venueLng };
    const newMap = new window.google.maps.Map(mapRef.current, {
      center: venuePos,
      zoom: 14,
      mapTypeControl: false,
      streetViewControl: false,
    });

    const venueMarker = new window.google.maps.Marker({
      position: venuePos,
      map: newMap,
      title: eventName,
    });
    
    const infoWindow = new window.google.maps.InfoWindow({
      content: `<div class="font-bold p-1">${eventName}</div>`,
    });
    venueMarker.addListener('click', () => infoWindow.open(newMap, venueMarker));
    
    setMap(newMap);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (!isMounted) return;
          const userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          new window.google.maps.Marker({
            position: userPos,
            map: newMap,
            icon: {
              path: window.google.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: '#4285F4',
              fillOpacity: 1,
              strokeColor: '#ffffff',
              strokeWeight: 2,
            },
            title: "Your Location",
          });
        },
        () => {
          if (isMounted) setErrorMsg("Location access denied. Showing venue only.");
        }
      );
    } else {
      setErrorMsg("Geolocation is not supported by this browser.");
    }

    return () => { isMounted = false; };
  }, [venueLat, venueLng, eventName]);

  useEffect(() => {
    if (map && route && window.google) {
      const directionsRenderer = new window.google.maps.DirectionsRenderer({
        map,
        suppressMarkers: true,
        preserveViewport: false,
        polylineOptions: { strokeColor: '#2563eb', strokeWeight: 5 }
      });
      directionsRenderer.setDirections(route);
    }
  }, [map, route]);

  return (
    <div className="w-full h-[250px] md:h-[400px] overflow-hidden relative">
      <div 
        ref={mapRef} 
        className="w-full h-full"
        aria-label={`Interactive map showing route to ${eventName}`}
        role="region"
      />
      {errorMsg && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#ffc900] border-2 border-black px-4 py-2 shadow-sm text-xs font-black uppercase text-black">
          {errorMsg}
        </div>
      )}
    </div>
  );
}
