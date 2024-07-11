import React, { useState, useEffect } from 'react';
import { useUserData } from '../../hooks/useUserData';
import { useAnimation } from '@src/hooks/useAnimation';
import { useOptimisticHunger } from '@src/hooks/useOptimisticHunger';
import PetImage from '../../components/main-page/PetImage';
import HungerBar from '../../components/main-page/HungerBar';
import ExperienceBar from '../../components/main-page/ExperienceBar';
import LevelUpMessage from '../../components/main-page/LevelUpMessage';
import FeedButton from '../../components/main-page/FeedButton';
import WalkButton from '../../components/main-page/WalkButton';
import { FaPaw } from 'react-icons/fa';
import { getPetImage } from '@src/utils/petUtils';
import axios from 'axios';
import { DEFAULT_HUNGER_LEVEL, WALK_CLOSE_DELAY } from '@src/constants';
import './MainPage.css';

interface Props {
  handleNavigation: (pageName: string) => void;
}

const MainPage: React.FC<Props> = ({ handleNavigation }) => {
  const APIURL = import.meta.env.VITE_API_LOCAL_MAINPAGEFETCH_URL as string;
  const { user, isLoading, isError, mutate } = useUserData(APIURL);

  const currentAnimation = useAnimation();

  const { hunger, updateHunger } = useOptimisticHunger(DEFAULT_HUNGER_LEVEL);
  const [showLevelUp, setShowLevelUp] = useState(false);

  useEffect(() => {
    if (user && user.user_pet_info.pet_hunger !== undefined) {
      updateHunger(user.user_pet_info.pet_hunger, true);
      console.log('Updated hunger from backend:', user.user_pet_info.pet_hunger);
    }
  }, [user]);

  useEffect(() => {
    if (!isLoading && !isError && user) {
      const intervalId = setInterval(() => {
        mutate(); // This will trigger a revalidation and fetch fresh data
      }, 1000); // Sync every minute

      return () => clearInterval(intervalId);
    }
    return () => {};
  }, [isLoading, isError, user, mutate]);

  const FeedUrl = import.meta.env.VITE_API_LOCAL_FEED_URL;

  const handleFeed = async (): Promise<void> => {
    try {
      const response = await axios.put(FeedUrl, { username: user!.user_info.username });
      const {
        hunger: newHunger,
        level: newLevel,
        experience: newExperience,
        experienceNeeded: newExperienceNeeded,
        totalExp: newTotalExp,
      } = response.data;
      console.log('Backend response:', response.data);

      // Update hunger with the backend's value
      updateHunger(newHunger, true);

      // Check for level up
      if (newLevel > user!.user_stats.level) {
        setShowLevelUp(true);
        setTimeout(() => setShowLevelUp(false), 1000);
      }

      // Update user data
      mutate(
        {
          ...user!,
          user_pet_info: {
            ...user!.user_pet_info,
            pet_hunger: newHunger,
          },
          user_stats: {
            ...user!.user_stats,
            level: newLevel,
            experience: newExperience,
            experienceNeeded: newExperienceNeeded,
            totalExp: newTotalExp,
          },
        },
        false,
      );
    } catch (error) {
      console.error('Error feeding pet:', error);
      alert('feeding error');
    }
  };

  const playUrl = import.meta.env.VITE_API_LOCAL_PLAY_URL;

  const handlePlay = async (): Promise<void> => {
    try {
      const response = await axios.put(playUrl, { username: user!.user_info.username });
      const {
        level: newLevel,
        experience: newExperience,
        experienceNeeded: newExperienceNeeded,
        totalExp: newTotalExp,
      } = response.data;
      console.log('Backend response:', response.data);
      // Check for level up
      if (newLevel > user!.user_stats.level) {
        setShowLevelUp(true);
        setTimeout(() => setShowLevelUp(false), 1000);
      }
      // Update user data
      mutate(
        {
          ...user!,
          user_stats: {
            ...user!.user_stats,
            level: newLevel,
            experience: newExperience,
            experienceNeeded: newExperienceNeeded,
            totalExp: newTotalExp,
          },
        },
        false,
      );
    } catch (error) {
      console.error('Error playing with pet:', error);
      alert('Play error');
    }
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

  console.log('Rendering with hunger:', hunger);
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
          <ExperienceBar
            level={user.user_stats.level}
            currentExperience={user.user_stats.experience}
            experienceNeeded={user.user_stats.experienceNeeded}
          />
          <HungerBar hungerLevel={hunger} />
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
      <LevelUpMessage show={showLevelUp} newLevel={user.user_stats.level} />
    </div>
  );
};

export default MainPage;
