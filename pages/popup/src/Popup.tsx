import { useState, useEffect } from 'react';
import { withErrorBoundary, withSuspense } from '@chrome-extension-boilerplate/shared';
import axios from 'axios';
import MainPage from './pages/MainPage/MainPage';
import Menu from './pages/ChoosePetsPage/Menu';
import Login from './pages/LoginAndSignupPage/Login';
import SignUp from './pages/LoginAndSignupPage/SignUp';
import TabNavigation from './components/navigation/TabNavigation';
import AchievementsPage from './pages/AchievementsPage/AchievementsPage';
import ShopPage from './pages/ShopPage/ShopPage';
import SignupSuccessMessage from './components/LoginAndSignUp/SignupSuccessMessage';
import StatsPage from './pages/StatsPage/StatsPage';
import InventoryPage from './pages/InventoryPage/InventoryPage';

const Popup = () => {
  const [currentPage, setCurrentPage] = useState('Login');
  const [showSignupSuccess, setShowSignupSuccess] = useState(false);

  useEffect(() => {
    chrome.storage.local.get(['token', 'username'], async result => {
      if (result.token) {
        try {
          const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/verify-token`, {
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
  const showTabNavigation = ['MainPage', 'Achievements', 'Shop', 'Stats', 'Inventory'].includes(currentPage);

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
        {currentPage === 'Shop' && <ShopPage />}
        {currentPage === 'Stats' && <StatsPage />}
        {currentPage === 'Inventory' && <InventoryPage />}
      </div>
    </div>
  );
};

export default withErrorBoundary(withSuspense(Popup, <div>Loading...</div>), <div>Error Occurred</div>);
