import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      {/* Outer spinning ring */}
      <div className="relative flex items-center justify-center w-20 h-20">
        <div className="absolute inset-0 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        {/* Inner pulsing circle */}
        <div className="w-12 h-12 bg-neutral-dark/10 dark:bg-accent/10 border border-primary/40 rounded-full flex items-center justify-center animate-pulse shadow-inner">
          <Sparkles className="w-5 h-5 text-primary animate-bounce" />
        </div>
      </div>
      
      {/* Brand Label */}
      <h2 className="mt-6 font-serif font-extrabold text-lg tracking-[0.2em] text-primary uppercase animate-pulse">
        PAYAL NOVELTY
      </h2>
      <p className="mt-2 text-slate-400 text-[10px] uppercase tracking-[0.3em] font-semibold">
        Loading Luxury...
      </p>
    </div>
  );
}
