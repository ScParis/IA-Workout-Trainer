import React, { useState, useEffect, useRef } from 'react';
import { CloseIcon, PlayIcon, PauseIcon } from './icons';

interface RestTimerOverlayProps {
  timerData: {
    duration: number;
    key: number; // To re-trigger the timer for the same exercise
  };
  onClose: () => void;
}

const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

const RestTimerOverlay: React.FC<RestTimerOverlayProps> = ({ timerData, onClose }) => {
  const [remaining, setRemaining] = useState(timerData.duration);
  const [isPaused, setIsPaused] = useState(true); // Combines 'idle' and 'paused' states
  
  const endTimeRef = useRef<number>(0);
  const remainingOnPauseRef = useRef<number>(timerData.duration);
  // FIX: Initialize useRef with null. `useRef` requires an initial value when not used for a DOM element ref.
  const intervalRef = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);

  // Keep onClose callback fresh to avoid stale closures
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Reset timer when a new exercise rest starts
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRemaining(timerData.duration);
    remainingOnPauseRef.current = timerData.duration;
    setIsPaused(true);
  }, [timerData.key]);

  const handleClose = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    onCloseRef.current();
  };

  // Main timer logic, robust against backgrounding
  useEffect(() => {
    // Don't run timer if it's paused
    if (isPaused) {
      return;
    }

    // Set the target end time when the timer starts or resumes
    endTimeRef.current = Date.now() + remainingOnPauseRef.current * 1000;

    const tick = () => {
      const newRemaining = Math.max(0, Math.round((endTimeRef.current - Date.now()) / 1000));
      setRemaining(newRemaining);

      if (newRemaining <= 0) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        // Give a moment for the 100% progress to show before closing
        setTimeout(() => onCloseRef.current(), 500); 
      }
    };

    const handleVisibilityChange = () => {
      // Sync time when returning to the app if timer is running
      if (document.visibilityState === 'visible') {
        tick();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    tick(); // Run once immediately to avoid 1s delay
    intervalRef.current = window.setInterval(tick, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isPaused]); // This effect re-runs whenever the paused state changes

  const handlePrimaryAction = () => {
    // If it's running and we're about to pause it, save the remaining time
    if (!isPaused) { 
        remainingOnPauseRef.current = remaining;
    }
    setIsPaused(prev => !prev);
  };
  
  const isIdle = isPaused && remaining === timerData.duration;
  const progressPercentage = timerData.duration > 0 ? ((timerData.duration - remaining) / timerData.duration) * 100 : 0;

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-80 bg-slate-800/80 backdrop-blur-md rounded-2xl shadow-2xl z-50 p-4 border border-cyan-500/50 animate-fade-in-up">
        <style>{`
            @keyframes fade-in-up {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in-up {
                animation: fade-in-up 0.3s ease-out forwards;
            }
        `}</style>
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-lg text-cyan-300">Descanso</h3>
        <button onClick={handleClose} className="p-1 rounded-full hover:bg-slate-700 transition-colors">
          <CloseIcon className="w-5 h-5 text-slate-400" />
        </button>
      </div>
      <div className="text-center">
        <p className="text-5xl font-mono font-extrabold text-white tracking-wider">{formatTime(remaining)}</p>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-2 my-4 overflow-hidden">
        <div
          className="h-2 rounded-full bg-cyan-400 transition-all duration-500 ease-linear"
          style={{ width: `${progressPercentage}%`}}
        ></div>
      </div>
      <div className="flex items-center space-x-2">
        <button 
          onClick={handlePrimaryAction}
          className="w-full text-center py-2 font-bold text-slate-900 bg-cyan-400 rounded-lg hover:bg-cyan-300 transition-colors flex items-center justify-center space-x-2"
        >
          {isPaused ? <PlayIcon className="w-5 h-5" /> : <PauseIcon className="w-5 h-5" />}
          <span>
            {isIdle && 'Iniciar Descanso'}
            {!isIdle && isPaused && 'Continuar'}
            {!isPaused && 'Pausar'}
          </span>
        </button>
        <button 
          onClick={handleClose}
          className="w-1/3 text-center py-2 font-bold text-slate-300 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
        >
          Pular
        </button>
      </div>
    </div>
  );
};

export default RestTimerOverlay;