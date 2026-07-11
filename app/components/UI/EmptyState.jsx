import { Calendar } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-[#1a1a1a] brutal-border brutal-shadow">
      <div className="w-20 h-20 bg-[#ff90e8] brutal-border flex items-center justify-center mb-6">
        <Calendar size={40} className="text-black" />
      </div>
      <h3 className="text-2xl font-black text-black dark:text-white mb-4 uppercase italic">No physical events?</h3>
      <p className="text-black dark:text-white font-bold mb-8 max-w-sm uppercase text-sm opacity-70">Add a location to your Google Calendar events to see them here.</p>
      <a
        href="https://calendar.google.com"
        target="_blank"
        rel="noopener noreferrer"
        className="brutal-btn brutal-btn-yellow"
      >
        GO TO CALENDAR
      </a>
    </div>
  );
}
