import React from 'react';
import './TabNavigation.css';

interface TabNavigationProps {
  currentPage: string;
  handleNavigation: (pageName: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ currentPage, handleNavigation }) => {
  const tabs = ['Menu', 'SignUp', 'Login', 'MainPage', 'Achievements'];
  return (
    <div className="tab-navigation">
      {tabs.map(tab => (
        <button
          key={tab}
          className={`tab ${currentPage === tab ? 'active' : ''}`}
          onClick={() => handleNavigation(tab)}
          title={tab} // This adds a tooltip with the full name
        >
          {tab === 'Achievements' ? 'Achieve...' : tab}
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;
