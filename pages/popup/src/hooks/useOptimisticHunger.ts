import { useState, useEffect } from 'react';

const HUNGER_DECREASE_PER_HOUR = 4;
const UPDATE_INTERVAL = 1000; // Update every minute

export function useOptimisticHunger(initialHunger: number) {
  const [hungerState, setHungerState] = useState({
    value: initialHunger,
    lastUpdated: Date.now(),
  });

  const updateHunger = (newHunger: number, fromBackend = false) => {
    setHungerState(prevState => ({
      value: newHunger,
      lastUpdated: fromBackend ? Date.now() : prevState.lastUpdated,
    }));
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setHungerState(prevState => {
        const elapsedHours = (Date.now() - prevState.lastUpdated) / 3600000;
        const hungerDecrease = elapsedHours * HUNGER_DECREASE_PER_HOUR;
        return {
          value: Math.max(0, prevState.value - hungerDecrease),
          lastUpdated: Date.now(),
        };
      });
    }, UPDATE_INTERVAL);

    return () => clearInterval(intervalId);
  }, []);

  return { hunger: Math.round(hungerState.value), updateHunger };
}

// hungerState.value