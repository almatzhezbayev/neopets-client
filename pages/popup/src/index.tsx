import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.css';
import Popup from '@src/Popup';
import '@src/index.css';

function init() {
  const appContainer = document.querySelector('#app-container');
  if (!appContainer) {
    throw new Error('Can not find #app-container');
  }
  const root = createRoot(appContainer);

  root.render(<Popup />);
}

init();
