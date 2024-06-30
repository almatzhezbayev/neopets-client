// Commented out the moving image on screen for now

// import React, { useState, useEffect } from 'react';

// interface Position {
//   x: number;
//   y: number;
// }

const App: React.FC = () => {
  return <h5>Working</h5>;
  // const [position, setPosition] = useState<Position>({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  // const [targetPosition, setTargetPosition] = useState<Position>({
  //   x: window.innerWidth / 2,
  //   y: window.innerHeight / 2,
  // });

  // useEffect(() => {
  //   console.log('content ui loaded');

  //   const handleClick = (event: MouseEvent) => {
  //     // Update target position based on click coordinates
  //     setTargetPosition({ x: event.clientX, y: event.clientY });
  //   };

  //   // Add click event listener to the document
  //   document.addEventListener('click', handleClick);

  //   // Clean up the event listener when the component unmounts
  //   return () => {
  //     document.removeEventListener('click', handleClick);
  //   };
  // }, []);

  // useEffect(() => {
  //   const movementFactor = 0.02;
  //   // Smoothly update position towards target position
  //   const animationFrame = requestAnimationFrame(() => {
  //     setPosition(currentPos => ({
  //       x: currentPos.x + (targetPosition.x - currentPos.x) * movementFactor,
  //       y: currentPos.y + (targetPosition.y - currentPos.y) * movementFactor,
  //     }));
  //   });

  //   return () => cancelAnimationFrame(animationFrame);
  // }, [targetPosition, position]);

  // return (
  //   <div
  //     style={{
  //       position: 'fixed',
  //       top: 0,
  //       left: 0,
  //       transform: `translate(${position.x}px, ${position.y}px)`,
  //       zIndex: 9999,
  //       transition: 'transform 1s ease out',
  //     }}>
  //     <img
  //       src={'https://images.neopets.com/games/tradingcards/242.gif'}
  //       alt="Pet"
  //       style={{ height: '200px', width: '200px', borderRadius: '10px', boxShadow: '0 0 10px rgba(0,0,0,0.5)' }}></img>
  //   </div>
  // );
};

export default App;
