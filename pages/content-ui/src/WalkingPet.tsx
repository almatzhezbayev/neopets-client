import React, { useState, useEffect } from 'react';

interface Position {
  x: number;
  y: number;
}

interface Props {
  isWalking: boolean;
  petImage: string;
}

const WalkingPet: React.FC<Props> = ({ isWalking, petImage }) => {
  const [position, setPosition] = useState<Position>({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [targetPosition, setTargetPosition] = useState<Position>({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  });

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
      <img
        src={petImage}
        alt="Pet"
        style={{ height: '200px', width: '200px', borderRadius: '10px', boxShadow: '0 0 10px rgba(0,0,0,0.5)' }}
      />
    </div>
  );
};

export default WalkingPet;
