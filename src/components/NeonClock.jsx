import React, { useState, useEffect } from 'react';

function NeonClock({ durationInSeconds, isRunning, onComplete }) {
  const [secondsLeft, setSecondsLeft] = useState(durationInSeconds);

  useEffect(() => {
    if (!isRunning) {
      setSecondsLeft(durationInSeconds); // Reset timer when not running
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft(prevSeconds => {
        if (prevSeconds <= 1) {
          clearInterval(timer);
          onComplete(); // Call onComplete function when timer hits zero
          return 0;
        }
        return prevSeconds - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, durationInSeconds, onComplete]);

  const minutes = Math.floor(secondsLeft / 180);
  const seconds = secondsLeft % 180;
  const displayTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className={`relative p-4 text-center text-4xl font-mono text-neon-blue font-bold opacity-0 transition-opacity duration-500 ${isRunning ? 'opacity-100' : ''}`}>
      <div className="relative">
        {displayTime}
        <div className="absolute inset-0 bg-transparent-panel rounded-lg -z-10 animate-pulse"></div>
      </div>
      <p className="mt-2 text-sm text-security-muted">Analysis in progress...</p>
    </div>
  );
}

export default NeonClock;