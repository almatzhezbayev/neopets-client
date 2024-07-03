import { useState, useEffect } from 'react';

interface ExperienceConfig {
  initialLevel?: number;
  initialExperience?: number;
  initialExperienceNeeded?: number;
  experiencePerFeed: number;
  experiencePerPlay: number;
}

export const useExperienceSystem = ({
  initialLevel = 1,
  initialExperience = 0,
  initialExperienceNeeded = 20,
  experiencePerFeed,
  experiencePerPlay
}: ExperienceConfig) => {
  const [level, setLevel] = useState(initialLevel);
  const [experience, setExperience] = useState(initialExperience);
  const [experienceNeeded, setExperienceNeeded] = useState(initialExperienceNeeded);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const addExperience = (amount: number) => {
    setExperience(prev => {
      const newExperience = prev + amount;
      if (newExperience >= experienceNeeded) {
        setLevel(l => l + 1);
        setShowLevelUp(true);
        setExperienceNeeded(n => n + 20);
        return newExperience - experienceNeeded;
      }
      return newExperience;
    });
  };

  const addExperienceFeed = () => addExperience(experiencePerFeed);
  const addExperiencePlay = () => addExperience(experiencePerPlay);

  useEffect(() => {
    if (showLevelUp) {
      const timer = setTimeout(() => {
        setShowLevelUp(false);
      }, 1000); // Hide the message after 1 second
      return () => clearTimeout(timer);
    }
    return undefined; // Add this line
  }, [showLevelUp]);

  return { 
    level, 
    experience, 
    experienceNeeded, 
    showLevelUp, 
    addExperienceFeed, 
    addExperiencePlay 
  };
};