import React from 'react';
import './LevelUpMessage.css';

interface LevelUpMessageProps {
  show: boolean;
  newLevel: number;
}

const LevelUpMessage: React.FC<LevelUpMessageProps> = ({ show, newLevel }) => {
  if (!show) return null;

  return (
    <div className="level-up-overlay">
      <div className="level-up-message">
        <h2>Level Up!</h2>
        <p>You are now level {newLevel}</p>
      </div>
    </div>
  );
};

export default LevelUpMessage;
