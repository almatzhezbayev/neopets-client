import { useEffect, useState } from 'react';
import FeedButton from './FeedButton';
// import axios from 'axios';

// Define the props that this component takes
interface Props {
  decr: number; // The amount to decrease the pet's hunger by each tick
  ms: number; // The length of each tick in milliseconds
  feedingIncr: number; // The amount to increase the pet's hunger by when fed
  initialPetHunger: number; // The pet's initial hunger level
}

const HungerBarAndFeedButton = ({ decr, ms, feedingIncr, initialPetHunger }: Props) => {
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

  // Render the component
  return (
    <>
      <h1 className="text-center">Hunger</h1>
      <div className="container text-center">
        <div className="row">
          <div className="col-8 offset-2">
            {' '}
            {/* Center the progress bar with Bootstrap classes */}
            <div className="progress" role="progressbar" aria-valuenow={hungerLevel} style={{ height: '40px' }}>
              <div className="progress-bar" style={{ width: hungerLevel + '%' }}></div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col">
            <h2>Fullness : {hungerLevel}/100</h2> {/*Display the current hunger level*/}
          </div>
        </div>
      </div>
      <div className="d-grid mx-auto col-1 ">
        <FeedButton onClick={handleClick}> Feed </FeedButton>
      </div>
    </>
  );
};

export default HungerBarAndFeedButton;
