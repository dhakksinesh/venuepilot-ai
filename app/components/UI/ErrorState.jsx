import { AlertCircle } from "lucide-react";

export default function ErrorState({ message }) {
  return (
    <div className="p-8 bg-[#ffc900] brutal-border brutal-shadow flex items-start gap-4">
      <div className="flex-shrink-0 mt-1">
        <AlertCircle className="w-8 h-8 text-black" />
      </div>
      <div>
        <h3 className="text-xl font-black text-black uppercase tracking-tighter mb-2">Something went wrong</h3>
        <p className="text-black font-bold uppercase text-sm leading-tight">{message}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-black text-white font-black uppercase text-xs hover:bg-[#ff90e8] transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
