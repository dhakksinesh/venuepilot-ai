"use client";
import { useEffect } from 'react';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';

export default function Toast({ type, message, onClose, duration = 5000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const bgColor = type === 'success' ? 'bg-[#00f5d4]' : 'bg-[#ff90e8]';

  return (
    <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 p-6 brutal-border brutal-shadow ${bgColor} flex items-center justify-between gap-6 min-w-[320px]`}>
      <div className="flex items-center gap-3 text-black">
        {type === 'success' ? (
          <CheckCircle className="w-6 h-6 stroke-[3px]" />
        ) : (
          <AlertTriangle className="w-6 h-6 stroke-[3px]" />
        )}
        <span className="font-black uppercase tracking-tight text-sm">{message}</span>
      </div>
      <button onClick={onClose} className="hover:rotate-90 transition-transform">
        <X className="w-5 h-5 text-black stroke-[3px]" />
      </button>
    </div>
  );
}
