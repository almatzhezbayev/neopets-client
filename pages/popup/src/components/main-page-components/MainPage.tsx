import { useUserData } from '../../hooks/useUserData';
import PetImage from './PetImage';
import HungerBarAndFeedButton from './HungerBarAndFeedButton';

const MainPage = () => {
  const APIURL = import.meta.env.VITE_API_WORKING_URL;
  // Fetch user data from API using custom hook
  const { user, isLoading, isError } = useUserData(APIURL);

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
          ms={100000}
          feedingIncr={10}
          initialPetHunger={user!.user_pet_info.pet_hunger}></HungerBarAndFeedButton>
      </div>
    </>
  );
};

export default MainPage;
