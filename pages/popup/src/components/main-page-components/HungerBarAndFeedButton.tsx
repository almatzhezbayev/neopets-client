import { useEffect, useState } from 'react';
import FeedButton from './FeedButton';
// import axios from 'axios';

// Define the props that this component takes
interface Props {
  decr: number; // The amount to decrease the pet's hunger by each tick
  ms: number; // The length of each tick in milliseconds
  feedingIncr: number; // The amount to increase the pet's hunger by when fed
  initialPetHunger: number; // The pet's initial hunger level
  onFeed: () => void;
}

const HungerBarAndFeedButton = ({ decr, ms, feedingIncr, initialPetHunger, onFeed }: Props) => {
  // Define a state variable for the pet's current hunger level
  const [hungerLevel, setHungerLevel] = useState(initialPetHunger);

  const updateHungerBar = () => {
    // Calculate the new hunger level considering the feeding increment
    const newHungerLevel = hungerLevel + feedingIncr;
    // Set the hunger level to the new level or 100, whichever is lower
    setHungerLevel(Math.min(newHungerLevel, 100));
  };

  // Define a click handler for the feed button, want to update hunger bar and post new hunger to backend
  const handleClick = () => {
    // First update frontend hunger bar
    updateHungerBar();
    // Update experience points
    onFeed();
    // Update backend hunger
    // axios
    //   .put(import.meta.env.VITE_API_LOCAL_MAINMENU_URL, {
    //     username: 'testUser 1',
    //     hunger: hungerLevel,
    //   })
    //   .then(response => {
    //     if (response.status === 200) {
    //       console.log('Hunger Updated successfully:', response.data);
    //     } else {
    //       console.error('Error updating hunger:', response.data);
    //     }
    //   })
    //   .catch(error => {
    //     console.error('Error updating hunger:', error);
    //   });
  };

  // Define a useEffect hook that runs when the component mounts
  useEffect(() => {
    // Set up an interval that runs every `ms` milliseconds
    const intervalId = setInterval(() => {
      setHungerLevel(p => {
        if (p === 0) {
          return 0;
        }
        // Decrease the pet's hunger level by `decr`, but don't let it go below 0
        const newHungerLevel = p - decr;
        return newHungerLevel < 0 ? 0 : newHungerLevel;
      });
    }, ms);

    // Cleanup function to clear the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, [ms, decr]); // Add `ms` and `decr` as dependencies to re-run the effect if they change

  // change color depending on hunger
  const getHungerColor = (hungerLevel: number) => {
    if (hungerLevel > 75) return '#4CAF50'; // Green
    if (hungerLevel > 50) return '#FFC107'; // Yellow
    if (hungerLevel > 25) return '#FF9800'; // Orange
    return '#F44336'; // Red
  };

  const hungerColor = getHungerColor(hungerLevel);

  // Render the component
  return (
    <div className="container-fluid p-0">
      <h3 className="custom-heading text-center mb-2">Hunger Bar</h3>
      <div className="row g-0">
        <div className="col-1"></div>
        <div className="col-10">
          <div
            className="progress"
            role="progressbar"
            aria-valuenow={hungerLevel}
            style={{ height: '40px', position: 'relative' }}>
            <div
              className="progress-bar"
              style={{
                width: `${hungerLevel}%`,
                transition: 'width 0.5s ease-in-out',
                backgroundColor: hungerColor,
              }}></div>
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'black',
                fontWeight: 'bold',
              }}>
              Fullness: {hungerLevel}%
            </div>
          </div>
        </div>
        <div className="col-1"></div>
      </div>
      <div className="d-grid gap-2 col-6 mx-auto mt-2">
        <FeedButton onClick={handleClick}>Feed</FeedButton>
      </div>
    </div>
  );
};

export default HungerBarAndFeedButton;
