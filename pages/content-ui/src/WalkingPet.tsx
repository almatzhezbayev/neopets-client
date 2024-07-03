import React, { useState, useEffect } from 'react';

interface Position {
  x: number;
  y: number;
}

interface Props {
  isWalking: boolean;
  petImage: string;
  onStopWalking: () => void;
}

const WalkingPet: React.FC<Props> = ({ isWalking, petImage, onStopWalking }) => {
  const [position, setPosition] = useState<Position>({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [targetPosition, setTargetPosition] = useState<Position>({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  });
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      setTargetPosition({ x: event.clientX, y: event.clientY });
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);

  useEffect(() => {
    const movementFactor = 0.02;
    const animationFrame = requestAnimationFrame(() => {
      setPosition(currentPos => ({
        x: currentPos.x + (targetPosition.x - currentPos.x) * movementFactor,
        y: currentPos.y + (targetPosition.y - currentPos.y) * movementFactor,
      }));
    });

    return () => cancelAnimationFrame(animationFrame);
  }, [targetPosition, position]);

  if (!isWalking) return null;

  const handlePetInteraction = (event: React.MouseEvent | React.KeyboardEvent) => {
    event.stopPropagation();
    if (event.type === 'click' || (event as React.KeyboardEvent).key === 'Enter') {
      setShowMenu(prevShowMenu => !prevShowMenu);
    }
  };

  const handleGoBackToPopup = () => {
    setShowMenu(false);
    onStopWalking();
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        transform: `translate(${position.x}px, ${position.y}px)`,
        zIndex: 9999,
        transition: 'transform 1s ease out',
      }}>
      <div
        role="button"
        tabIndex={0}
        onClick={handlePetInteraction}
        onKeyDown={handlePetInteraction}
        aria-label="Toggle pet menu"
        style={{
          cursor: 'pointer',
          display: 'inline-block',
        }}>
        <img
          src={petImage}
          alt="Pet"
          style={{
            height: '200px',
            width: '200px',
            borderRadius: '10px',
            boxShadow: '0 0 10px rgba(0,0,0,0.5)',
          }}
        />
      </div>
      {showMenu && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'white',
            border: '1px solid #ccc',
            borderRadius: '5px',
            padding: '10px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            zIndex: 10000,
          }}>
          <button
            onClick={handleGoBackToPopup}
            style={{
              padding: '5px 10px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '3px',
              cursor: 'pointer',
            }}>
            Go Back to Popup
          </button>
        </div>
      )}
    </div>
  );
};

export default WalkingPet;
