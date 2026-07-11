"use client";
import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import Toast from '../UI/Toast';
import { format } from 'date-fns';
import { calculateLeaveByTime } from '@/app/utils/dateUtils';

export default function EmailReminder({ eventData, weatherData, travelData, geminiBriefing }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: '' }

  const sendEmail = async () => {
    setLoading(true);
    try {
      const leaveDate = calculateLeaveByTime(eventData.start, travelData?.travelTime?.duration_in_traffic_value, 900);
      const leaveTimeFormat = leaveDate ? format(leaveDate, 'h:mm a') : 'N/A';

      const payload = {
        eventName: eventData.summary,
        eventDateTime: format(new Date(eventData.start), 'PPpp'),
        venueAddress: eventData.location,
        weatherSummary: `${weatherData?.weatherCondition || 'N/A'}, ${weatherData?.temperature || 0}°C`,
        leaveByTime: leaveTimeFormat,
        geminiBriefing: geminiBriefing || "No briefing generated.",
      };

      const res = await fetch('/api/gmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send email');

      setStatus({ type: 'success', message: 'Reminder sent to your Gmail!' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mt-8 flex justify-center">
        <button
          onClick={sendEmail}
          disabled={loading || status?.type === 'success'}
          className="brutal-btn brutal-btn-yellow w-full sm:w-auto flex items-center justify-center gap-3"
        >
          {loading ? (
            <span className="animate-spin border-[3px] border-black border-t-white rounded-full w-5 h-5"></span>
          ) : (
            <Send className="w-5 h-5 stroke-[3px]" />
          )}
          {status?.type === 'success' ? 'SENT TO GMAIL!' : 'SEND EMAIL REMINDER'}
        </button>
      </div>
      {status && (
        <Toast
          type={status.type}
          message={status.message}
          onClose={() => setStatus(null)}
        />
      )}
    </>
  );
}
