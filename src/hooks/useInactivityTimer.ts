import { useState, useEffect, useCallback, useRef } from 'react';

interface UseInactivityTimerProps {
  inactivityThreshold?: number; // seconds before showing warning
  countdownDuration?: number; // seconds for countdown
  onTimeout: () => void;
  isActive: boolean;
}

export const useInactivityTimer = ({
  inactivityThreshold = 30,
  countdownDuration = 30,
  onTimeout,
  isActive,
}: UseInactivityTimerProps) => {
  const [showWarning, setShowWarning] = useState(false);
  const [countdown, setCountdown] = useState(countdownDuration);
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownTimerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimers = useCallback(() => {
    // Clear existing timers
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }
    if (countdownTimerRef.current) {
      clearInterval(countdownTimerRef.current);
    }

    // Reset state
    setShowWarning(false);
    setCountdown(countdownDuration);

    // Start new inactivity timer only if active
    if (isActive) {
      inactivityTimerRef.current = setTimeout(() => {
        setShowWarning(true);
        setCountdown(countdownDuration);

        // Start countdown
        countdownTimerRef.current = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              if (countdownTimerRef.current) {
                clearInterval(countdownTimerRef.current);
              }
              onTimeout();
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }, inactivityThreshold * 1000);
    }
  }, [inactivityThreshold, countdownDuration, onTimeout, isActive]);

  const dismissWarning = useCallback(() => {
    setShowWarning(false);
    resetTimers();
  }, [resetTimers]);

  // Set up event listeners for user activity
  useEffect(() => {
    if (!isActive) {
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
      setShowWarning(false);
      return;
    }

    const events = ['mousedown', 'mousemove', 'keydown', 'touchstart', 'scroll'];

    const handleActivity = () => {
      if (!showWarning) {
        resetTimers();
      }
    };

    events.forEach((event) => {
      document.addEventListener(event, handleActivity);
    });

    // Initial timer start
    resetTimers();

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity);
      });
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    };
  }, [isActive, showWarning, resetTimers]);

  return {
    showWarning,
    countdown,
    dismissWarning,
  };
};
