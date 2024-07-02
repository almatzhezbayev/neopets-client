import { useState, useEffect } from 'react';
import { useUserData } from '../../hooks/useUserData';
import PetImage from './PetImage';
import HungerBarAndFeedButton from './HungerBarAndFeedButton';
import ExperienceBar from './ExperienceBar';
import LevelUpMessage from './LevelUpMessage';
import { FaPaw } from 'react-icons/fa';
import './MainPage.css';

const MainPage = () => {
  const APIURL = import.meta.env.VITE_API_WORKING_URL;
  console.log(APIURL);
  const { user, isLoading, isError } = useUserData(APIURL);

  const [level, setLevel] = useState<number>(1);
  const [experience, setExperience] = useState<number>(0);
  const [experienceNeeded, setExperienceNeeded] = useState<number>(20);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const experiencePerFeed = 10;

  const handleFeed = () => {
    // Update experience
    setExperience(prev => {
      const newExperience = prev + experiencePerFeed;
      if (newExperience >= experienceNeeded) {
        const newLevel = level + 1;
        setLevel(newLevel);
        setShowLevelUp(true);
        setExperienceNeeded(n => n + 20);
        return newExperience - experienceNeeded;
      }
      return newExperience;
    });
  };

  const [happiness, setHappiness] = useState<number>(50);
  const handlePlay = () => {
    setHappiness(prev => Math.min(prev + 10, 100)); // Increase happiness by 10, max 100
    console.log(happiness);
    setExperience(prev => {
      const newExperience = prev + 5; // Gain 5 experience points for playing
      if (newExperience >= experienceNeeded) {
        const newLevel = level + 1;
        setLevel(newLevel);
        setShowLevelUp(true);
        setExperienceNeeded(n => n + 20);
        return newExperience - experienceNeeded;
      }
      return newExperience;
    });
  };

  useEffect(() => {
    if (showLevelUp) {
      const timer = setTimeout(() => {
        setShowLevelUp(false);
      }, 1000); // Hide the message after 1 second
      return () => clearTimeout(timer);
    }
    return undefined; // Add this line
  }, [showLevelUp]);

  if (isLoading) {
    return <h1 className="text-center">Loading your pet...</h1>;
  }

  if (isError) {
    return <h1 className="text-center text-danger">{isError.message}</h1>;
  }

  return (
    <div className="container-fluid p-2">
      <div className="card custom-card shadow-sm">
        <div className="card-body p-2">
          <h4 className="custom-heading text-center mb-2">Welcome, {user!.user_info?.username}!</h4>
          <div className="text-center mb-2">
            <PetImage imageURL={user!.user_pet_info.pet_image} onPlay={handlePlay} />
          </div>
          <h5 className="custom-heading text-center mb-2">
            <span className="pet-name-container">
              <FaPaw className="pet-name-icon" />
              {user!.user_pet_info.pet_name}
            </span>
          </h5>
          <ExperienceBar level={level} currentExperience={experience} experienceNeeded={experienceNeeded} />
          <HungerBarAndFeedButton
            decr={1}
            ms={1000000}
            feedingIncr={10}
            initialPetHunger={user!.user_pet_info.pet_hunger}
            onFeed={handleFeed}
          />
          <div className="happiness-bar mt-2">
            <div className="progress">
              <div
                className="progress-bar bg-success"
                role="progressbar"
                style={{ width: `${happiness}%` }}
                aria-valuenow={happiness}
                aria-valuemin={0}
                aria-valuemax={100}>
                Happiness: {happiness}%
              </div>
            </div>
          </div>
          {/* <button onClick={handleWalkWithPet} className="btn btn-primary mt-3">
            {isWalking ? 'Stop Walking Pet' : 'Walk with Pet'}
          </button> */}
        </div>
      </div>
      <LevelUpMessage show={showLevelUp} newLevel={level} />
    </div>
  );
};

export default MainPage;
