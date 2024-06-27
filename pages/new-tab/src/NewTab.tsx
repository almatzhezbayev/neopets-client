import '@src/NewTab.css';
import { withErrorBoundary, withSuspense } from '@chrome-extension-boilerplate/shared';
import DraggableImage from './components/DraggableImage';

const NewTab = () => {
  const shoryuImageURL =
    'https://static.wikia.nocookie.net/guilds/images/8/85/Shoyru.gif/revision/latest/thumbnail/width/360/height/360?cb=20180524134815';
  return <DraggableImage imageUrl={shoryuImageURL}></DraggableImage>;
};

export default withErrorBoundary(withSuspense(NewTab, <div> Loading ... </div>), <div> Error Occur </div>);
