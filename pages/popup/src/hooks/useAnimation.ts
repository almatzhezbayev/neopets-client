import { useState, useEffect } from 'react';
import { ANIMATIONS, ANIMATION_DURATION, ANIMATION_INTERVAL } from '@src/constants';

export const useAnimation = () => {
  const [currentAnimation, setCurrentAnimation] = useState<string>('');

  useEffect(() => {
    const animationInterval = setInterval(() => {
      const randomAnimation = ANIMATIONS[Math.floor(Math.random() * ANIMATIONS.length)];
      setCurrentAnimation(randomAnimation);
      setTimeout(() => setCurrentAnimation(''), ANIMATION_DURATION);
    }, ANIMATION_INTERVAL);

    return () => clearInterval(animationInterval);
  }, []);

  return currentAnimation;
};