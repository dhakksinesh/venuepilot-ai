"use client";
import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Calendar, Map } from 'lucide-react';
import { useCalendarEvents } from '@/app/hooks/useCalendarEvents';
import { useEvent } from '@/app/context/EventContext';
import EventCard from '../EventCard/EventCard';
import EmptyState from '../UI/EmptyState';
import ErrorState from '../UI/ErrorState';
import LoadingSkeleton from '../UI/LoadingSkeleton';

import WeatherWidget from '../WeatherWidget/WeatherWidget';
import TravelInfo from '../TravelInfo/TravelInfo';
import NearbyPlaces from '../NearbyPlaces/NearbyPlaces';
const MapView = dynamic(() => import('../MapView/MapView'), { ssr: false, loading: () => <div className="h-[250px] md:h-[400px] bg-white dark:bg-black brutal-border brutal-shadow animate-pulse" /> });
const GeminiBriefing = dynamic(() => import('../GeminiBriefing/GeminiBriefing'), { ssr: false });
import EmailReminder from '../EmailReminder/EmailReminder';

export default function Dashboard() {
  const { events, loading: eventsLoading, error: eventsError } = useCalendarEvents();
  const {
    selectedEvent, setSelectedEvent,
    weatherData, setWeatherData,
    travelData, setTravelData,
    nearbyPlaces, setNearbyPlaces,
    geminiBriefing, setGeminiBriefing
  } = useEvent();

  const [widgetLoading, setWidgetLoading] = useState(false);
  const [eventLocationData, setEventLocationData] = useState(null);
  const [widgetsError, setWidgetsError] = useState('');

  // Handle Event Selection
  useEffect(() => {
    if (!selectedEvent) return;

    let isMounted = true;
    const fetchWidgetData = async () => {
      setWidgetLoading(true);
      setWidgetsError('');
      setEventLocationData(null);
      setWeatherData(null);
      setTravelData(null);
      setNearbyPlaces(null);
      setGeminiBriefing('');

      try {
        // 1. Geocode Location
        const geoRes = await fetch(`/api/geocode?address=${encodeURIComponent(selectedEvent.location)}`);
        if (!geoRes.ok) throw new Error('Could not find venue location');
        const locData = await geoRes.json();

        if (!isMounted) return;
        setEventLocationData(locData);

        // 2. We need user's current location to calculate travel time (Origin)
        // For simplicity, let's use a fixed origin or attempt geolocation via browser here.
        // Actually, user requested /api/directions with originLat/Lng. 
        // We will fetch user geolocation first.
        let originLat = locData.lat; // default to same
        let originLng = locData.lng;

        try {
          const pos = await new Promise((res, rej) => {
            navigator.geolocation.getCurrentPosition(res, rej, { timeout: 5000 });
          });
          originLat = pos.coords.latitude;
          originLng = pos.coords.longitude;
        } catch (e) {
          console.log("Could not get user location, defaulting origin to venue for directions demo.");
        }

        if (!isMounted) return;

        // 3. Parallel fetch
        const [weatherRes, directionsRes, placesResAll] = await Promise.all([
          fetch(`/api/weather?lat=${locData.lat}&lng=${locData.lng}&eventDateTime=${encodeURIComponent(selectedEvent.start)}`),
          fetch(`/api/directions?originLat=${originLat}&originLng=${originLng}&destination=${encodeURIComponent(selectedEvent.location)}&eventDateTime=${encodeURIComponent(selectedEvent.start)}`),
          Promise.all([
            fetch(`/api/places?lat=${locData.lat}&lng=${locData.lng}&type=parking`).then(r => r.ok ? r.json() : []),
            fetch(`/api/places?lat=${locData.lat}&lng=${locData.lng}&type=restaurant`).then(r => r.ok ? r.json() : []),
            fetch(`/api/places?lat=${locData.lat}&lng=${locData.lng}&type=lodging`).then(r => r.ok ? r.json() : [])
          ])
        ]);

        if (isMounted) {
          if (weatherRes.ok) setWeatherData(await weatherRes.json());
          if (directionsRes.ok) setTravelData(await directionsRes.json());
          setNearbyPlaces({
            parking: placesResAll[0],
            restaurant: placesResAll[1],
            lodging: placesResAll[2]
          });
        }

      } catch (err) {
        if (isMounted) setWidgetsError(err.message);
      } finally {
        if (isMounted) setWidgetLoading(false);
      }
    };

    fetchWidgetData();
    return () => { isMounted = false; };
  }, [selectedEvent, setWeatherData, setTravelData, setNearbyPlaces, setGeminiBriefing]);


  if (eventsLoading) return <LoadingSkeleton />;
  if (eventsError) return <ErrorState message={eventsError} />;
  if (events.length === 0) return <EmptyState />;

  return (
    <div className="flex flex-col gap-12">
      {/* Top Section: Event Selection */}
      <div className="w-full flex flex-col gap-6">
        <h2 className="text-3xl font-black text-black dark:text-white uppercase italic border-b-[4px] border-black pb-2 flex items-center gap-3 self-start">
          <Calendar className="w-8 h-8 text-black dark:text-white fill-white dark:fill-black" /> Your Events
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((evt) => (
            <EventCard
              key={evt.id}
              event={evt}
              isSelected={selectedEvent?.id === evt.id}
              onSelect={setSelectedEvent}
            />
          ))}
        </div>
      </div>

      {/* Bottom Section: Details */}
      <div className="w-full border-t-[4px] border-black pt-12">
        {!selectedEvent ? (
          <div className="p-12 bg-[#ffc900] brutal-border border-dashed brutal-shadow text-center">
            <p className="text-black font-black text-2xl uppercase tracking-tighter italic whitespace-normal">Select an event from above to analyze</p>
          </div>
        ) : (
          <div className="space-y-12 pb-24">
            {widgetsError && <ErrorState message={widgetsError} />}

            {widgetLoading && !eventLocationData ? (
              <div className="bg-white dark:bg-[#1a1a1a] brutal-border brutal-shadow text-center">
                <div className="animate-spin border-[6px] border-[#ff90e8] border-t-black dark:border-t-white rounded-full w-16 h-16 mx-auto mb-6"></div>
                <p className="text-black dark:text-white font-black text-lg uppercase tracking-widest">Analyzing event details...</p>
              </div>
            ) : (
              <>
                {eventLocationData && (
                  <div className="space-y-6">
                    <h3 className="font-black text-black dark:text-white text-3xl uppercase italic px-1 flex items-center gap-3 whitespace-normal">
                      <Map className="w-8 h-8 text-black dark:text-white fill-white dark:fill-black" /> Route & Venue
                    </h3>
                    <div className="brutal-border brutal-shadow brutal-hover">
                      <MapView
                        venueLat={eventLocationData.lat}
                        venueLng={eventLocationData.lng}
                        eventName={selectedEvent.summary}
                        route={travelData?.route}
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {weatherData && <WeatherWidget weatherData={weatherData} />}
                  {travelData && <TravelInfo travelData={travelData} eventDateTime={selectedEvent.start} />}
                </div>

                {nearbyPlaces && <NearbyPlaces nearbyPlaces={nearbyPlaces} />}

                <GeminiBriefing
                  eventData={selectedEvent}
                  weatherData={weatherData}
                  travelData={travelData}
                  nearbyPlaces={nearbyPlaces}
                />

                <EmailReminder
                  eventData={selectedEvent}
                  weatherData={weatherData}
                  travelData={travelData}
                  geminiBriefing={geminiBriefing}
                />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
