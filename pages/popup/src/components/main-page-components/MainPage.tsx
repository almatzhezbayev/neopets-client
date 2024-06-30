import { useState } from 'react';
import { useUserData } from '../../hooks/useUserData';
import PetImage from './PetImage';
import HungerBarAndFeedButton from './HungerBarAndFeedButton';
import ExperienceBar from './ExperienceBar';
import { FaPaw } from 'react-icons/fa';
import './MainPage.css';

const MainPage = () => {
  const APIURL = import.meta.env.VITE_API_WORKING_URL;
  console.log(APIURL);
  const { user, isLoading, isError } = useUserData(APIURL);

  const [level, setLevel] = useState<number>(1);
  const [experience, setExperience] = useState<number>(0);
  const [experienceNeeded, setExperienceNeeded] = useState<number>(20);
  const experiencePerFeed = 10;

  const handleFeed = () => {
    // Update experience
    setExperience(prev => {
      const newExperience = prev + experiencePerFeed;
      if (newExperience >= experienceNeeded) {
        setLevel(l => l + 1);
        setExperienceNeeded(n => n + 20);
        return newExperience - experienceNeeded;
      }
      return newExperience;
    });
  };

  if (isLoading) {
    return <h1 className="text-center">Loading your pet...</h1>;
  }

  if (isError) {
    return <h1 className="text-center text-danger">{isError.message}</h1>;
  }

  return (
    <div className="container my-4">
      <div className="row">
        <div className="col-12">
          <h3 className="custom-heading text-end mb-4">Welcome, {user!.user_info?.username}!</h3>
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card custom-card shadow-lg">
            <div className="card-body">
              <div className="text-center mb-4">
                <PetImage imageURL={user!.user_pet_info.pet_image} />
              </div>
              <h3 className="custom-heading text-center mb-4">
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FaPaw className="me-2" style={{ marginRight: '5px' }} />
                  {user!.user_pet_info.pet_name}
                </span>
              </h3>
              <ExperienceBar level={level} currentExperience={experience} experienceNeeded={experienceNeeded} />
              <HungerBarAndFeedButton
                decr={1}
                ms={1000000}
                feedingIncr={10}
                initialPetHunger={user!.user_pet_info.pet_hunger}
                onFeed={handleFeed}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
