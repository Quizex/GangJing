
import React, { useState, useEffect } from 'react';
import { TICKER_MESSAGES } from '../constants';

const Ticker: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TICKER_MESSAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-black/40 border-y border-blue-500/30 py-1 overflow-hidden">
      <div className="whitespace-nowrap flex items-center gap-8 text-xs font-mono text-blue-400">
        <span className="flex-shrink-0 px-2 bg-blue-500 text-black font-bold uppercase tracking-widest">Live Alert</span>
        <div className="animate-pulse">
           {TICKER_MESSAGES[index]}
        </div>
      </div>
    </div>
  );
};

export default Ticker;
