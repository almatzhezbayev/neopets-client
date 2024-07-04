import React, { useState, KeyboardEvent } from 'react';

interface Props {
  imageURL: string;
  onPlay: () => void;
  currentAnimation: string;
}

const PetImage = ({ imageURL, onPlay, currentAnimation }: Props) => {
  const [isBouncing, setIsBouncing] = useState(false);

  const handleInteraction = () => {
    setIsBouncing(true);
    onPlay();
    setTimeout(() => setIsBouncing(false), 500); // Bounce for 500ms
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); // Prevent scrolling for space key
      handleInteraction();
    }
  };

  return (
    <div
      className={`pet-image-container ${currentAnimation ? `animate-${currentAnimation}` : ''}`}
      onClick={handleInteraction}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label="Play with pet">
      <img src={imageURL} alt="Pet" className={`pet-image ${isBouncing ? 'animate-bounce' : ''}`} />
    </div>
  );
};

export default PetImage;
