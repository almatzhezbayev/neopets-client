import React, { useState } from 'react';
import { withErrorBoundary, withSuspense } from '@chrome-extension-boilerplate/shared';
import MainPage from './components/main-page-components/MainPage';
import Menu from './components/choose-pets-components/Menu';
import Login from './components/login-components/Login';
import SignUp from './components/login-components/SignUp';
import TabNavigation from './components/navigation-components/TabNavigation';
import AchievementsPage from './components/achievements-components/AchievementsPage';
import SignupSuccessMessage from './components/login-components/SignupSuccessMessage';

const Popup = () => {
  const [currentPage, setCurrentPage] = useState('SignUp');
  const [showSignupSuccess, setShowSignupSuccess] = useState(false);

  const handleNavigation = (pageName: string) => {
    setCurrentPage(pageName);
  };

  const handleSubmitFrontend = () => {
    setCurrentPage('Login');
    // Add a small delay before showing the success message
    setTimeout(() => {
      setShowSignupSuccess(true);
    }, 500); // 500ms delay, adjust as needed
  };

  const handleCloseSignupSuccess = () => {
    setShowSignupSuccess(false);
  };

  return (
    <div className="popup-container">
      <SignupSuccessMessage show={showSignupSuccess} onClose={handleCloseSignupSuccess} />
      <TabNavigation currentPage={currentPage} handleNavigation={handleNavigation} />
      <div className="page-content">
        {currentPage === 'Menu' && <Menu handleNavigation={handleNavigation} />}
        {currentPage === 'SignUp' && (
          <SignUp handleNavigation={handleNavigation} handleSubmitFrontend={handleSubmitFrontend} />
        )}
        {currentPage === 'Login' && <Login handleNavigation={handleNavigation} />}
        {currentPage === 'MainPage' && <MainPage handleNavigation={handleNavigation} />}
        {currentPage === 'Achievements' && <AchievementsPage />}
      </div>
    </div>
  );
};

export default withErrorBoundary(withSuspense(Popup, <div>Loading...</div>), <div>Error Occurred</div>);
