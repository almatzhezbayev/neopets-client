import React from 'react';
import Achievements from '@src/components/acheivements/Achievements';
import './AchievementsPage.css';

const achievementsData = [
  { id: 1, name: 'Growing Up', description: 'Reach level 5 with your pet', unlocked: false },
  { id: 2, name: 'Centenarian', description: 'Keep your pet alive for 100 days', unlocked: false },
  { id: 3, name: 'Routine Master', description: 'Feed and play with your pet every day for a week', unlocked: false },
  {
    id: 4,
    name: 'Perfect Balance',
    description: "Maintain your pet's hunger level between 40-60 for 24 hours",
    unlocked: false,
  },
  { id: 5, name: 'Early Bird', description: 'Feed your pet before 7 AM', unlocked: false },
  // Add more achievements here
];

const AchievementsPage: React.FC = () => {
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
