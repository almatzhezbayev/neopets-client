import React, { useState, useEffect } from 'react';
import { useUserData } from '../../hooks/useUserData';
import { useExperienceSystem } from '../../hooks/useExperienceSystem';
import PetImage from '../../components/main-page/PetImage';
import HungerBar from '../../components/main-page/HungerBar';
import ExperienceBar from '../../components/main-page/ExperienceBar';
import LevelUpMessage from '../../components/main-page/LevelUpMessage';
import FeedButton from '../../components/main-page/FeedButton';
import WalkButton from '../../components/main-page/WalkButton';
import { FaPaw } from 'react-icons/fa';
import { getPetImage } from '@src/utils/petUtils';
import {
  ANIMATIONS,
  ANIMATION_DURATION,
  ANIMATION_INTERVAL,
  DEFAULT_HUNGER_LEVEL,
  HUNGER_DECREASE_INTERVAL,
  HUNGER_INCREASE_AMOUNT,
  WALK_CLOSE_DELAY,
} from '@src/constants';
import './MainPage.css';

interface Props {
  handleNavigation: (pageName: string) => void;
}

const MainPage: React.FC<Props> = ({ handleNavigation }) => {
  const APIURL = import.meta.env.VITE_API_LOCAL_MAINPAGEFETCH_URL as string;
  const { user, isLoading, isError } = useUserData(APIURL);

  const { level, experience, experienceNeeded, showLevelUp, addExperienceFeed, addExperiencePlay } =
    useExperienceSystem({
      initialLevel: user?.user_stats.level || 1,
      initialExperience: user?.user_stats.experience || 0,
      initialExperienceNeeded: user?.user_stats.experienceNeeded || 20,
      totalExp: user?.user_stats.totalExp || 0,
      experiencePerFeed: 10,
      experiencePerPlay: 5,
    });

  const [currentAnimation, setCurrentAnimation] = useState<string>('');
  const [hungerLevel, setHungerLevel] = useState<number>(DEFAULT_HUNGER_LEVEL);

  useEffect(() => {
    const animationInterval = setInterval(() => {
      const randomAnimation = ANIMATIONS[Math.floor(Math.random() * ANIMATIONS.length)];
      setCurrentAnimation(randomAnimation);
      setTimeout(() => setCurrentAnimation(''), ANIMATION_DURATION);
    }, ANIMATION_INTERVAL);

    return () => clearInterval(animationInterval);
  }, []);

  useEffect(() => {
    let intervalId: number | undefined;

    if (!isLoading && !isError && user) {
      setHungerLevel(user.user_pet_info.pet_hunger);
      intervalId = setInterval(() => {
        setHungerLevel(prevHunger => Math.max(prevHunger - 1, 0));
      }, HUNGER_DECREASE_INTERVAL);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isLoading, isError, user]);

  const handleFeed = (): void => {
    addExperienceFeed();
    setHungerLevel(prevHunger => Math.min(prevHunger + HUNGER_INCREASE_AMOUNT, 100));
  };

  const handlePlay = (): void => {
    addExperiencePlay();
  };

  const handleWalkWithPet = (): void => {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (tabs[0].id && user) {
        chrome.tabs.sendMessage(
          tabs[0].id,
          {
            action: 'startWalking',
            petImage: getPetImage(user.user_pet_info.pet_species),
          },
          () => {
            setTimeout(() => {
              window.close();
            }, WALK_CLOSE_DELAY);
          },
        );
      }
    });
  };

  const handleLogout = (): void => {
    if (window.confirm('Are you sure you want to log out?')) {
      chrome.storage.local.remove(['token', 'username'], () => {
        console.log('User data removed');
        handleNavigation('Login');
      });
    }
  };

  if (isLoading) {
    return <h1 className="text-center">Loading your pet...</h1>;
  }

  if (isError) {
    return <h1 className="text-center text-danger">{isError.message}</h1>;
  }

  if (!user) {
    return <h1 className="text-center text-danger">User data not found</h1>;
  }

  return (
    <div className="container-fluid p-2">
      <div className="card custom-card shadow-sm">
        <div className="card-body p-2">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="custom-heading mb-0">Welcome, {user.user_info.username}!</h4>
            <button className="btn btn-danger btn-sm logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
          <div className="text-center mb-2">
            <PetImage
              imageURL={getPetImage(user.user_pet_info.pet_species)}
              onPlay={handlePlay}
              currentAnimation={currentAnimation}
            />
          </div>
          <h5 className="custom-heading text-center mb-2">
            <span className="pet-name-container">
              <FaPaw className="pet-name-icon" />
              {user.user_pet_info.pet_name}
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
