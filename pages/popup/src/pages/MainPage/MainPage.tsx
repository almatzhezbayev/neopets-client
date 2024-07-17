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
import { User } from '@src/types/user';
import { DEFAULT_HUNGER_LEVEL, WALK_CLOSE_DELAY } from '@src/constants';
import { getToken } from '@src/utils/authUtils';
import './MainPage.css';

interface Props {
  handleNavigation: (pageName: string) => void;
}

interface PetActionResponse {
  hunger?: number;
  level: number;
  experience: number;
  experienceNeeded: number;
  totalExp: number;
}

const MainPage: React.FC<Props> = ({ handleNavigation }) => {
  const APIURL = `${import.meta.env.VITE_API_BASE_URL}/api/user-pet-data` as string;
  const { data: user, isLoading, isError, mutate } = useUserData<User>(APIURL);

  const currentAnimation = useAnimation();

  const { hunger, updateHunger } = useOptimisticHunger(user?.user_pet_info.pet_hunger ?? DEFAULT_HUNGER_LEVEL);
  const [showLevelUp, setShowLevelUp] = useState(false);

  useEffect(() => {
    if (user?.user_pet_info.pet_hunger !== undefined) {
      updateHunger(user.user_pet_info.pet_hunger, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const USER_DATA_POLL_INTERVAL = 20000;

  useEffect(() => {
    if (!isLoading && !isError && user) {
      const intervalId = setInterval(mutate, USER_DATA_POLL_INTERVAL);
      return () => clearInterval(intervalId);
    }
    return () => { };
  }, [isLoading, isError, user, mutate]);

  const handleAction = async (url: string, actionType: string) => {
    try {
      const token = await getToken();
      const response = await axios.put<PetActionResponse>(url, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const {
        hunger: newHunger,
        level: newLevel,
        experience: newExperience,
        experienceNeeded: newExperienceNeeded,
        totalExp: newTotalExp,
      } = response.data;

      if (actionType === 'feed') {
        updateHunger(newHunger!, true);
      }

      if (newLevel > user!.user_stats.level) {
        setShowLevelUp(true);
        setTimeout(() => setShowLevelUp(false), 1000);
      }

      mutate(
        {
          ...user!,
          user_pet_info:
            actionType === 'feed' ? { ...user!.user_pet_info, pet_hunger: newHunger! } : user!.user_pet_info,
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
      alert(`${actionType} error`);
    }
  };

  const handleFeed = () => handleAction(`${import.meta.env.VITE_API_BASE_URL}/api/feed`, 'feed');
  const handlePlay = () => handleAction(`${import.meta.env.VITE_API_BASE_URL}/api/play`, 'play');

  const handleWalkWithPet = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
      if (tabs[0].id && user) {
        chrome.tabs.sendMessage(
          tabs[0].id,
          { action: 'startWalking', petImage: getPetImage(user.user_pet_info.pet_species) },
          () => setTimeout(window.close, WALK_CLOSE_DELAY),
        );
      }
    });
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      chrome.storage.local.remove(['token', 'username'], () => handleNavigation('Login'));
    }
  };

  if (isLoading) return <h1 className="text-center">Loading your pet...</h1>;
  if (isError) return <h1 className="text-center text-danger">{isError.message}</h1>;

  return (
    <div className="container-fluid p-2">
      <div className="card custom-card shadow-sm">
        <div className="card-body p-2">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="custom-heading mb-0">Welcome, {user!.user_info.username}!</h4>
            <button className="btn btn-danger btn-sm logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
          <div className="text-center mb-2">
            <PetImage
              imageURL={getPetImage(user!.user_pet_info.pet_species)}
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
          <ExperienceBar
            level={user!.user_stats.level}
            currentExperience={user!.user_stats.experience}
            experienceNeeded={user!.user_stats.experienceNeeded}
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
      <LevelUpMessage show={showLevelUp} newLevel={user!.user_stats.level} />
    </div>
  );
};

export default MainPage;
