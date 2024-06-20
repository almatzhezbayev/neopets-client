import '@src/Popup.css';
import { withErrorBoundary, withSuspense } from '@chrome-extension-boilerplate/shared';

import HungerBarAndFeedButton from './components/HungerBarAndFeedButton';
import { useUserData } from './hooks/useUserData';
import PetImage from './components/PetImage';

const Popup = () => {
  // Fetch user data from API using custom hook
  const { user, isLoading, isError } = useUserData(
    'https://run.mocky.io/v3/4da616b0-301b-4297-9cd5-cd1987c79e94',
    // https://run.mocky.io/v3/05395e9d-5152-4e2d-923e-cafcfc8e7f8a - mock error
  );

  // Render a loading message while the page is fetching data
  if (isLoading) {
    return <h1 className="text-center">Page Loading</h1>;
  }

  if (isError) {
    return <h1 className="text-center text-danger">{isError.message}</h1>;
  }

  return (
    <>
      <h3 className="text-end">{user!.user_info.username}</h3>
      <div className="spacing">
        <PetImage imageURL={user!.user_pet_info.pet_image}></PetImage>
        <h3 className="text-center">{user!.user_pet_info.pet_name}</h3>
      </div>
      <div>
        <HungerBarAndFeedButton
          decr={1}
          ms={100000000}
          feedingIncr={10}
          initialPetHunger={user!.user_pet_info.pet_hunger}></HungerBarAndFeedButton>
      </div>
    </>
  );
};

export default withErrorBoundary(withSuspense(Popup, <div> Loading ... </div>), <div> Error Occur </div>);
