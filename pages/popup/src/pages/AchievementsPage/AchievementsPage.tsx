import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Achievements from '@src/components/acheivements/Achievements';
import './AchievementsPage.css';
import { getUserId, getToken } from '@src/utils/authUtils'; // Adjust the path if your authUtils.ts file is in a different location


enum ACHIEVEMENT_TYPES {
  GROWING_UP,
  NOVICE_NOURISHER,
  NOVICE_PLAYMATE,
  VIP_USER,
  EARLY_BIRD,
}

const AchievementsPage: React.FC = () => {
  const [achievementsData, setAchievementsData] = useState([
    { id: ACHIEVEMENT_TYPES.GROWING_UP, name: 'Growing Up', description: 'Reach level 5 with your pet', unlocked: false },
    { id: ACHIEVEMENT_TYPES.NOVICE_NOURISHER, name: 'Novice Nourisher', description: 'Feed your pet 10 times', unlocked: false },
    { id: ACHIEVEMENT_TYPES.NOVICE_PLAYMATE, name: 'Novice Playmate', description: 'Play with your pet 10 times', unlocked: false },
    { id: ACHIEVEMENT_TYPES.VIP_USER, name: 'VIP User', description: 'Log in for 7 days in a row', unlocked: false },
    { id: ACHIEVEMENT_TYPES.EARLY_BIRD, name: 'Early Bird', description: 'Feed your pet before 7 AM', unlocked: false },
    // Add more achievements here
  ]);

  // const AchievementsPage: React.FC = () => {
  //   const [achievementsData, setAchievementsData] = useState([]);

  useEffect(() => {

    const fetchAchievements = async () => {
      try {
        const token = await getToken();
        const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/achievements`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const rawAchievements = response.data.achievements;
        const remoteAchievementsData = achievementsData.map((item) => {
          const id = item.id;
          switch (id) {
            case ACHIEVEMENT_TYPES.GROWING_UP:
              item.unlocked = rawAchievements.growingUp
              break;

            case ACHIEVEMENT_TYPES.NOVICE_NOURISHER:
              item.unlocked = rawAchievements.noviceNourisher
              break;

            case ACHIEVEMENT_TYPES.NOVICE_PLAYMATE:
              item.unlocked = rawAchievements.novicePlaymate
              break;

            case ACHIEVEMENT_TYPES.VIP_USER:
              item.unlocked = rawAchievements.vipUser
              break;

            case ACHIEVEMENT_TYPES.EARLY_BIRD:
              item.unlocked = rawAchievements.earlyBird
              break;
          }
          return item;
        })

        console.log(remoteAchievementsData)

        setAchievementsData(remoteAchievementsData);

      } catch (error) {
        console.error("Error fetching achievements:", error);
      }
    };

    const handleFeed = async () => {
      try {
        // 1. Get the User ID (Choose ONE of the methods below)
        const userId = getUserId(); // Replace with your actual function call

        // 2. Send the Feed Request
        const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/feed`, {
          userId: userId,
        });

        // 3. Handle the Response (same as before)
        if (response.status >= 200 && response.status < 300) {
          console.log('Pet fed successfully!');
          fetchAchievements();
        } else {
          console.error('Feeding request failed:', response.status, response.data);
        }
      } catch (error) {
        console.error('Error during feeding:', error);
      }
    };

    // useEffect(() => {
    //   fetchAchievements();
    // }, []);




    // useEffect(() => {
    //   const noviceNourisherIndex = achievementsData.findIndex(
    //     (achievement) => achievement.name === 'Novice Nourisher'
    //   );

    //   if (
    //     noviceNourisherIndex !== -1 &&
    //     achievementsData[noviceNourisherIndex].unlocked === false
    //   ) {
    //     const updatedAchievements = [...achievementsData];
    //     updatedAchievements[noviceNourisherIndex].unlocked = true;
    //     setAchievementsData(updatedAchievements);
    //   }
    //   fetchAchievements();

    // }, [achievementsData]);






    fetchAchievements();

  }, []);




  return (
    <div className="container-fluid p-2">
      <div className="card custom-card shadow-sm">
        <div className="card-body p-2">
          <h2 className="custom-heading text-center mb-4">Achievements</h2>
          <Achievements achievements={achievementsData} />
        </div>
      </div>
    </div>
  );
};




export default AchievementsPage;



