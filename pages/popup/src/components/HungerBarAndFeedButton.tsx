import { useEffect, useState } from 'react';
import FeedButton from './FeedButton';

// Define the props that this component takes
interface Props {
  decr: number; // The amount to decrease the pet's hunger by each tick
  ms: number; // The length of each tick in milliseconds
  feedingIncr: number; // The amount to increase the pet's hunger by when fed
  initialPetHunger: number; // The pet's initial hunger level
}

const HungerBarAndFeedButton = ({ decr, ms, feedingIncr, initialPetHunger }: Props) => {
  // Define a state variable for the pet's current hunger level
  const [hungerLevel, sethungerLevel] = useState(initialPetHunger);

  // Define a click handler for the feed button
  const handleClick = () => {
    sethungerLevel(p => {
      // If the pet's hunger is already at 100%, don't increase it
      if (p == 100) {
        return 100;
      }
      // If feeding the pet would increase its hunger above 100%, set it to 100%
      const distTo100 = 100 - p;
      if (distTo100 < feedingIncr) {
        sethungerLevel(100);
        return 100;
      }
      // Otherwise, increase the pet's hunger by the feeding increment
      return p + feedingIncr;
    });
  };

  // Define a useEffect hook that runs when the component mounts
  useEffect(() => {
    // Set up an interval that runs every `ms` milliseconds
    const intervalId = setInterval(() => {
      // Update the pet's hunger level
      sethungerLevel(p => {
        // If the pet's hunger is already at 0, stop the interval and return 0
        if (p == 0) {
          clearInterval(intervalId);
          return 0;
        }
        // If the pet's hunger is less than `decr`, set it to 0 immediately
        if (p < decr) {
          sethungerLevel(0);
          return 0;
        }
        // Otherwise, decrease the pet's hunger by `decr`
        return p - decr;
      });
    }, ms);
    // Clean up the interval when the component unmounts
    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handleClick]); // Reset the hunger level decrease interval when the feed button is pressed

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
