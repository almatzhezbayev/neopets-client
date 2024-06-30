import React from 'react';
import './ExperienceBar.css';

interface ExperienceBarProps {
  level: number;
  currentExperience: number;
  experienceNeeded: number;
}

const ExperienceBar: React.FC<ExperienceBarProps> = ({ level, currentExperience, experienceNeeded }) => {
  const levelPercentage = (currentExperience / experienceNeeded) * 100;

  return (
    <div className="exp-bar-container mb-3">
      <div className="exp-level-indicator">
        <span className="exp-level-number">{level}</span>
      </div>
      <div className="exp-progress-container">
        <div className="progress">
          <div
            className="progress-bar"
            role="progressbar"
            style={{ width: `${levelPercentage}%` }}
            aria-valuenow={levelPercentage}
            aria-valuemin={0}
            aria-valuemax={100}></div>
        </div>
        <div className="exp-numbers">
          {currentExperience} / {experienceNeeded} XP
        </div>
      </div>
    </div>
  );
};

export default ExperienceBar;
