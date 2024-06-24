import '@src/Popup.css';
import { withErrorBoundary, withSuspense } from '@chrome-extension-boilerplate/shared';
import MainPage from './components/main-page-components/MainPage';
import Menu from './components/choose-pets-components/Menu';
import Login from './components/login-components/Login';

const Popup = () => {
  const handleSwitch = (action: string) => {
    console.log('switched');
  };

  return <MainPage></MainPage>;
};

export default withErrorBoundary(withSuspense(Popup, <div> Loading ... </div>), <div> Error Occur </div>);
