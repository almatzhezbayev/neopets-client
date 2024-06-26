import '@src/Popup.css';
import { useState } from 'react';
import { withErrorBoundary, withSuspense } from '@chrome-extension-boilerplate/shared';
import MainPage from './components/main-page-components/MainPage';
import Menu from './components/choose-pets-components/Menu';
import Login from './components/login-components/Login';
import SignUp from './components/login-components/SignUp';
// import BackendTest from './components/testing-components/BackendTest';
// import TestTabs from './components/testing-components/TestTabs';

const Popup = () => {
  // return <BackendTest></BackendTest>;
  const [currentPage, setCurrentPage] = useState('Menu'); // Start with Menu

  const handleNavigation = (pageName: string) => {
    setCurrentPage(pageName);
  };

  const handleSwitch = (action: string) => {
    if (action === 'Sign Up') {
      setCurrentPage('SignUp');
      console.log('setting sign in');
    } else {
      setCurrentPage('Login');
      console.log('setting login');
    }
  };

  return (
    <div>
      {/* Navigation Links */}
      <button type="button" className="btn btn-primary mr-1" onClick={() => handleNavigation('Menu')}>
        Menu
      </button>
      <button type="button" className="btn btn-primary mr-1" onClick={() => handleNavigation('SignUp')}>
        Sign Up
      </button>
      <button type="button" className="btn btn-primary mr-1" onClick={() => handleNavigation('Login')}>
        Login
      </button>
      <button type="button" className="btn btn-primary mr-1" onClick={() => handleNavigation('MainPage')}>
        Main Page
      </button>
      {/* Added link for MainPage */}
      {/* Conditionally render the appropriate page component */}
      {currentPage === 'Menu' && <Menu />}
      {currentPage === 'SignUp' && <SignUp onSwitch={handleSwitch} />}
      {currentPage === 'Login' && <Login onSwitch={handleSwitch} />}
      {currentPage === 'MainPage' && <MainPage />} {/* Added rendering for MainPage */}
    </div>
  );
};

export default withErrorBoundary(withSuspense(Popup, <div> Loading ... </div>), <div> Error Occur </div>);
