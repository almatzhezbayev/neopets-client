import React from 'react';

interface Achievement {
  id: number;
  name: string;
  description: string;
  unlocked: boolean;
}

interface AchievementsProps {
  achievements: Achievement[];
}

const AchievementItem: React.FC<Achievement> = ({ name, description, unlocked }) => (
  <div className={`achievement ${unlocked ? 'unlocked' : ''}`}>
    <div className="achievement-icon">{unlocked ? '✓' : '?'}</div>
    <div className="achievement-info">
      <div className="achievement-name">{name}</div>
      <div className="achievement-description">{description}</div>
    </div>
  </div>
);

const Achievements: React.FC<AchievementsProps> = ({ achievements }) => {
  return (
    <div className="achievements-list">
      {achievements.map(achievement => (
        <AchievementItem key={achievement.id} {...achievement} />
      ))}
    </div>
  );
};

export default Achievements;
