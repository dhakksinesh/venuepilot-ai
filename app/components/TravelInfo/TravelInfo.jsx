"use client";
import React, { useMemo } from 'react';
import { format } from 'date-fns';
import { calculateLeaveByTime, isTimeSoon, isTimePast } from '@/app/utils/dateUtils';
import { Car, Clock, Navigation } from 'lucide-react';

export default function TravelInfo({ travelData, eventDateTime }) {
  if (!travelData || !eventDateTime) return null;

  const { distance, duration_in_traffic, duration_in_traffic_value } = travelData.travelTime || {};

  const leaveByDate = useMemo(() => {
    return calculateLeaveByTime(eventDateTime, duration_in_traffic_value, 900);
  }, [eventDateTime, duration_in_traffic_value]);

  const isSoon = useMemo(() => isTimeSoon(leaveByDate), [leaveByDate]);
  const isPast = useMemo(() => isTimePast(leaveByDate), [leaveByDate]);

  let statusColor = "text-emerald-600 bg-emerald-50 border-emerald-200";
  let statusText = "You have time";
  let animateClass = "";

  if (isPast) {
    statusColor = "text-red-700 bg-red-50 border-red-200";
    statusText = "You may be late!";
  } else if (isSoon) {
    statusColor = "text-red-600 bg-red-50 border-red-300";
    statusText = "Leave now!";
    animateClass = "pulse-border";
  }

  return (
    <div className="bg-white brutal-border p-6 brutal-shadow brutal-hover transition-colors">
      <h3 className="text-xl font-black text-black mb-6 flex items-center uppercase italic tracking-tighter">
        <Car className="w-6 h-6 mr-2 text-black fill-white" /> Journey Info
      </h3>

      <div className={`p-4 border-2 border-black mb-5 font-black flex flex-col items-center justify-center text-center brutal-shadow-sm ${isPast || isSoon ? 'bg-[#ff90e8]' : 'bg-[#ffc900]'} text-black`}>
        <span className="text-[10px] uppercase tracking-wider mb-1">Recommended Departure</span>
        <div className="text-3xl mb-1 tracking-tighter">{leaveByDate ? format(leaveByDate, 'h:mm a') : '--:--'}</div>
        <span className="text-xs uppercase border border-black bg-white px-3 py-1 mt-1">{statusText}</span>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 brutal-border bg-white flex items-center justify-center">
            <Clock className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-black text-black opacity-60">Travel Time (Traffic)</div>
            <div className="font-black text-lg text-black">{duration_in_traffic}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 brutal-border bg-white flex items-center justify-center">
            <Navigation className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-black text-black opacity-60">Distance</div>
            <div className="font-black text-lg text-black">{distance}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
