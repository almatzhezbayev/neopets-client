import React from 'react';
import './TabNavigation.css';

interface TabNavigationProps {
  currentPage: string;
  handleNavigation: (pageName: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ currentPage, handleNavigation }) => {
  const tabs = ['MainPage', 'Achievements', 'Shop', 'Inventory', 'Stats'];

  return (
    <div className="tab-navigation">
      {tabs.map(tab => (
        <button
          key={tab}
          className={`tab ${currentPage === tab ? 'active' : ''}`}
          onClick={() => handleNavigation(tab)}
          title={tab}>
          {tab === 'MainPage' ? 'Home' : tab}
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;
