import React, { memo } from 'react';
import { formatDateString } from '@/app/utils/dateUtils';
import { checkIfToday } from '@/app/utils/dateUtils';
import { MapPin, Clock } from 'lucide-react';

const EventCard = memo(({ event, isSelected, onSelect }) => {
  const isTodayEvent = checkIfToday(event.start);

  return (
    <div
      onClick={() => onSelect(event)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onSelect(event); }}
      tabIndex={0}
      role="button"
      aria-label={`Event: ${event.summary}`}
      className={`p-5 cursor-pointer transition-all brutal-border brutal-shadow-sm brutal-hover ${isSelected ? 'bg-[#ff90e8]' : isTodayEvent ? 'bg-[#ffc900]' : 'bg-white dark:bg-[#1a1a1a]'
        }`}
    >
      <h3 className={`font-extrabold text-xl mb-1 uppercase tracking-tight ${isSelected || isTodayEvent ? 'text-black' : 'text-black dark:text-white'}`}>{event.summary}</h3>
      <div className={`flex items-start text-sm font-bold mb-2 ${isSelected || isTodayEvent ? 'text-black opacity-80' : 'text-black dark:text-white opacity-80'}`}>
        <Clock className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
        <span>{formatDateString(event.start)}</span>
      </div>
      <div className={`flex items-start text-sm font-bold ${isSelected || isTodayEvent ? 'text-black opacity-80' : 'text-black dark:text-white opacity-80'}`}>
        <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
        <span className="line-clamp-2 underline decoration-2">{event.location}</span>
      </div>
    </div>
  );
});

EventCard.displayName = 'EventCard';
export default EventCard;
