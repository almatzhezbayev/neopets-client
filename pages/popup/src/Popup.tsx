import '@src/Popup.css';
import { withErrorBoundary, withSuspense } from '@chrome-extension-boilerplate/shared';
import MainPage from './components/main-page-components/MainPage';
import Menu from './components/choose-pets-components/Menu';

const Popup = () => {
  return <Menu></Menu>;
};

export default withErrorBoundary(withSuspense(Popup, <div> Loading ... </div>), <div> Error Occur </div>);
