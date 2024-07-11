// useOptimisticHunger.ts
import { useState, useEffect } from 'react';

export function useOptimisticHunger(initialHunger: number) {
  const [hungerState, setHungerState] = useState({
    value: initialHunger,
    lastUpdated: Date.now(),
  });

  const updateHunger = (newHunger: number, fromBackend = false) => {
    setHungerState({
      value: newHunger,
      lastUpdated: fromBackend ? Date.now() : hungerState.lastUpdated,
    });
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setHungerState(prevState => {
        const elapsedTime = (Date.now() - prevState.lastUpdated) / 1000; // in seconds
        const hungerDecrease = (elapsedTime / 3600) * 3600; // 4 hunger per hour
        return {
          value: Math.max(0, prevState.value - hungerDecrease),
          lastUpdated: Date.now(),
        };
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return { hunger: Math.round(hungerState.value), updateHunger };
}