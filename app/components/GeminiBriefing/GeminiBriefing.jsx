"use client";
import React, { useState } from 'react';
import { Sparkles, Copy, Check } from 'lucide-react';
import { useEvent } from '@/app/context/EventContext';

export default function GeminiBriefing({ eventData, weatherData, travelData, nearbyPlaces }) {
  const { geminiBriefing, setGeminiBriefing } = useEvent();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const generateBriefing = async () => {
    setLoading(true);
    setError('');
    try {
      const payload = {
        eventName: eventData.summary,
        eventDateTime: eventData.start,
        venueAddress: eventData.location,
        travelDuration: travelData?.travelTime?.duration_in_traffic || 'N/A',
        weatherCondition: weatherData?.weatherCondition || 'N/A',
        temperature: weatherData?.temperature || 0,
        precipitationProbability: weatherData?.precipitationProbability || 0,
        uvIndex: weatherData?.uvIndex || 0,
        parkingName: nearbyPlaces?.parking?.[0]?.name || 'N/A',
        restaurantName: nearbyPlaces?.restaurant?.[0]?.name || 'N/A',
        restaurantRating: nearbyPlaces?.restaurant?.[0]?.rating || 'N/A',
      };

      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate briefing');

      setGeminiBriefing(data.briefing);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(geminiBriefing);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#ff90e8] p-8 brutal-border brutal-shadow brutal-hover mt-10">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-black text-black flex items-center uppercase italic tracking-tighter">
          <Sparkles className="w-7 h-7 mr-2 text-black fill-white" /> AI Event Briefing
        </h3>
        {geminiBriefing && (
          <button
            onClick={copyToClipboard}
            className="text-xs font-black uppercase underline decoration-2 underline-offset-4 flex items-center"
          >
            {copied ? <Check className="w-3 h-3 mr-1" /> : <Copy className="w-3 h-3 mr-1" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        )}
      </div>

      {!geminiBriefing ? (
        <div className="text-center py-4">
          <button
            onClick={generateBriefing}
            disabled={loading}
            className="brutal-btn w-full sm:w-auto brutal-btn-teal flex items-center justify-center mx-auto"
          >
            {loading ? (
              <><span className="animate-spin mr-2 border-4 border-white border-t-black rounded-full w-5 h-5"></span> HOLD ON...</>
            ) : (
              <><Sparkles className="w-5 h-5 mr-2" /> CREATE BRIEFING</>
            )}
          </button>
          {error && <p className="text-sm font-black text-red-600 mt-4 uppercase border-2 border-black bg-white inline-block px-4 py-1">{error}</p>}
        </div>
      ) : (
        <div className="bg-white dark:bg-black p-6 brutal-border text-black dark:text-white font-bold text-base leading-relaxed max-w-none shadow-[4px_4px_0_0_#000]">
          {geminiBriefing.split('\n').map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < geminiBriefing.split('\n').length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
