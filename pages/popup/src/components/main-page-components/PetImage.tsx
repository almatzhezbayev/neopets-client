import React, { useState, KeyboardEvent } from 'react';

interface Props {
  imageURL: string;
  onPlay: () => void;
}

const PetImage = ({ imageURL, onPlay }: Props) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleInteraction = () => {
    setIsAnimating(true);
    onPlay();
    setTimeout(() => setIsAnimating(false), 500); // Reset animation after 500ms
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault(); // Prevent scrolling for space key
      handleInteraction();
    }
  };

  return (
    <div
      className="pet-image-container"
      onClick={handleInteraction}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label="Play with pet">
      <img src={imageURL} alt="Pet" className={`pet-image ${isAnimating ? 'animate-bounce' : ''}`} />
    </div>
  );
};

export default PetImage;
