import { useState, useEffect } from 'react';

interface ExperienceConfig {
  initialLevel: number;
  initialExperience: number;
  initialExperienceNeeded: number;
  totalExp: number;
  experiencePerFeed: number;
  experiencePerPlay: number;
}

export const useExperienceSystem = ({
  initialLevel,
  initialExperience,
  initialExperienceNeeded,
  totalExp,
  experiencePerFeed,
  experiencePerPlay
}: ExperienceConfig) => {
  const [level, setLevel] = useState(initialLevel);
  const [experience, setExperience] = useState(initialExperience);
  const [experienceNeeded, setExperienceNeeded] = useState(initialExperienceNeeded);
  const [totalExperience, setTotalExperience] = useState(totalExp);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const addExperience = (amount: number) => {
    setTotalExperience(prev => prev + amount);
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
      }, 1000);
      return () => clearTimeout(timer);
    }
    return () => {}
  }, [showLevelUp]);

  return { 
    level, 
    experience, 
    experienceNeeded, 
    totalExperience,
    showLevelUp, 
    addExperienceFeed, 
    addExperiencePlay 
  };
};