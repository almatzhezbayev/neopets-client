import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Achievements from '@src/components/acheivements/Achievements';
import './AchievementsPage.css';


const achievementIds = {
  'Growing Up': 1,
  'Novice Nourisher': 2,
  'Novice Playmate': 3,
  'VIP User': 4,
  'Early Bird': 5,
  // Add more achievement IDs here
};


const AchievementsPage: React.FC = () => {
  const [achievementsData, setAchievementsData] = useState([
    { id: 1, name: 'Growing Up', description: 'Reach level 5 with your pet', unlocked: false },
    { id: 2, name: 'Novice Nourisher', description: 'Feed your pet 10 times', unlocked: false },
    { id: 3, name: 'Novice Playmate', description: 'Play with your pet 10 times', unlocked: false },
    { id: 4, name: 'VIP User', description: 'Log in for 7 days in a row', unlocked: false },
    { id: 5, name: 'Early Bird', description: 'Feed your pet before 7 AM', unlocked: false },
    // Add more achievements here
  ]);


  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const response = await axios.get('/api/user-pet-data');
        const updatedAchievements = achievementsData.map((achievement) => ({
          ...achievement,
          unlocked: response.data.achievements[achievement.name] || false
        }));
        setAchievementsData(updatedAchievements);
      } catch (error) {
        console.error("Error fetching achievements:", error);
      }
    };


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
