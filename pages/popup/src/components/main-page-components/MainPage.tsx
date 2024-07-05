import { useState, useEffect } from 'react';
import { useUserData } from '../../hooks/useUserData';
import { useExperienceSystem } from '../../hooks/useExperienceSystem';
import PetImage from './PetImage';
import HungerBar from './HungerBar';
import ExperienceBar from './ExperienceBar';
import LevelUpMessage from './LevelUpMessage';
import FeedButton from './FeedButton';
import WalkButton from './WalkButton';
import { FaPaw } from 'react-icons/fa';
import './MainPage.css';

interface Props {
  handleNavigation: (pageName: string) => void;
}

const MainPage = ({ handleNavigation }: Props) => {
  const APIURL = import.meta.env.VITE_API_WORKING_URL;
  console.log(APIURL);
  const { user, isLoading, isError } = useUserData(APIURL);

  const { level, experience, experienceNeeded, showLevelUp, addExperienceFeed, addExperiencePlay } =
    useExperienceSystem({
      // When backend is setup can use the level data
      // initialLevel: user!.user_pet_info.level,
      // initialExperience: user!.user_pet_info.experience,
      // initialExperienceNeeded: user!.user_pet_info.experienceNeeded,
      experiencePerFeed: 10,
      experiencePerPlay: 5,
    });

  // random idle animation every 5 seconds
  const animations = ['wiggle', 'blink', 'spin', 'color-shift', 'grow'];
  const [currentAnimation, setCurrentAnimation] = useState('');

  useEffect(() => {
    const animationInterval = setInterval(() => {
      const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
      setCurrentAnimation(randomAnimation);
      setTimeout(() => setCurrentAnimation(''), 1000); // Animation duration
    }, 5000); // Trigger every 5 seconds

    return () => clearInterval(animationInterval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [hungerLevel, setHungerLevel] = useState(50); // default value while fetching data

  useEffect(() => {
    let intervalId: number | undefined;

    if (!isLoading && !isError && user) {
      setHungerLevel(user.user_pet_info.pet_hunger);
      intervalId = setInterval(() => {
        setHungerLevel(prevHunger => Math.max(prevHunger - 1, 0));
      }, 1000000); // time for a decrease of one hunger
    }

    return () => {
      if (intervalId !== undefined) {
        clearInterval(intervalId);
      }
    };
  }, [isLoading, isError, user]);

  const handleFeed = () => {
    addExperienceFeed();
    setHungerLevel(prevHunger => Math.min(prevHunger + 10, 100));
  };

  const handlePlay = () => {
    addExperiencePlay();
  };

  const handleWalkWithPet = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      chrome.tabs.sendMessage(
        tabs[0].id!,
        {
          action: 'startWalking',
          petImage: user!.user_pet_info.pet_image,
        },
        () => {
          setTimeout(() => {
            window.close();
          }, 100);
        },
      );
    });
  };

  const handleLogout = () => {
    chrome.storage.local.remove(['token', 'username'], () => {
      console.log('User data removed');
      handleNavigation('Login');
    });
  };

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
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="custom-heading mb-0">Welcome, {user!.user_info?.username}!</h4>
            <button className="btn btn-danger btn-sm logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
          <div className="text-center mb-2">
            <PetImage
              imageURL={user!.user_pet_info.pet_image}
              onPlay={handlePlay}
              currentAnimation={currentAnimation}
            />
          </div>
          <h5 className="custom-heading text-center mb-2">
            <span className="pet-name-container">
              <FaPaw className="pet-name-icon" />
              {user!.user_pet_info.pet_name}
            </span>
          </h5>
          <ExperienceBar level={level} currentExperience={experience} experienceNeeded={experienceNeeded} />
          <HungerBar hungerLevel={hungerLevel} />
          <div className="button-container mt-2">
            <div className="row g-2 w-100">
              <div className="col-6">
                <FeedButton onClick={handleFeed}>Feed</FeedButton>
              </div>
              <div className="col-6">
                <WalkButton onClick={handleWalkWithPet} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <LevelUpMessage show={showLevelUp} newLevel={level} />
    </div>
  );
};

export default MainPage;
