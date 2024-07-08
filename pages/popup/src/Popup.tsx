import { useState, useEffect } from 'react';
import { withErrorBoundary, withSuspense } from '@chrome-extension-boilerplate/shared';
import axios from 'axios';
import MainPage from './components/main-page-components/MainPage';
import Menu from './components/choose-pets-components/Menu';
import Login from './components/login-components/Login';
import SignUp from './components/login-components/SignUp';
import TabNavigation from './components/navigation-components/TabNavigation';
import AchievementsPage from './components/achievements-components/AchievementsPage';
import SignupSuccessMessage from './components/login-components/SignupSuccessMessage';

const Popup = () => {
  const [currentPage, setCurrentPage] = useState('Login');
  const [showSignupSuccess, setShowSignupSuccess] = useState(false);

  useEffect(() => {
    chrome.storage.local.get(['token', 'username'], async result => {
      if (result.token) {
        try {
          const response = await axios.get('http://localhost:3001/api/verify-token', {
            headers: { Authorization: `Bearer ${result.token}` },
          });
          if (response.data.isValid) {
            if (response.data.hasPet) {
              setCurrentPage('MainPage');
            } else {
              setCurrentPage('Menu');
            }
          } else {
            throw new Error('Token invalid');
          }
        } catch (error) {
          console.error('Error verifying token:', error);
          // Clear the invalid token from storage and redirect to login
          chrome.storage.local.remove(['token', 'username']);
          setCurrentPage('Login');
        }
      }
    });
  }, []);

  const handleNavigation = (pageName: string) => {
    setCurrentPage(pageName);
  };

  const handleSubmitFrontend = () => {
    setCurrentPage('Login');
    setTimeout(() => {
      setShowSignupSuccess(true);
    }, 500);
  };

  const handleCloseSignupSuccess = () => {
    setShowSignupSuccess(false);
  };

  // Determine if TabNavigation should be shown
  const showTabNavigation = ['MainPage', 'Achievements'].includes(currentPage);

  return (
    <div className="popup-container">
      <SignupSuccessMessage show={showSignupSuccess} onClose={handleCloseSignupSuccess} />
      {showTabNavigation && <TabNavigation currentPage={currentPage} handleNavigation={handleNavigation} />}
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
