// import { useState, useEffect, useCallback } from 'react';
// import { fetcher, useUserData } from './useUserData';
// import { useExperienceSystem } from './useExperienceSystem';
// import { User } from '@src/types/user';
// import axios from 'axios';

// export const useData = (apiUrl: string) => {
//   const { user, isLoading, isError, mutate } = useUserData(apiUrl);
//   const [hungerLevel, setHungerLevel] = useState<number>(100);

//   const { level, experience, experienceNeeded, showLevelUp, addExperienceFeed, addExperiencePlay } =
//     useExperienceSystem({
//       initialLevel: 1,
//       initialExperience: 0,
//       initialExperienceNeeded: 20,
//       totalExp: 0,
//       experiencePerFeed: 10,
//       experiencePerPlay: 5,
//     });

//   // Update hunger level when user data is fetched
//   useEffect(() => {
//     if (user) {
//       setHungerLevel(user.user_pet_info.pet_hunger);
//       addExperienceFeed(
//         user.user_stats.experience,
//         user.user_stats.experienceNeeded,
//         user.user_stats.level,
//         user.user_stats.totalExp,
//       );
//     }
//   }, [user, addExperienceFeed]);

//   // Sync with backend every 15 minutes
//   useEffect(() => {
//     const syncInterval = setInterval(async () => {
//       console.log('Syncing with backend...');
//       try {
//         const newData = await fetcher(apiUrl);
//         mutate(newData);
//         setHungerLevel(newData.user_pet_info.pet_hunger);
//       } catch (error) {
//         console.error('Error syncing with backend:', error);
//       }
//     }, 1000); // Change back to 900000 for 15 minutes in production
  
//     return () => clearInterval(syncInterval);
//   }, [apiUrl, mutate]);

//   const handleFeed = useCallback(async () => {
//     try {
//       const feedUrl = import.meta.env.VITE_API_LOCAL_FEED_URL;
//       const response = await axios.put(feedUrl, {
//         username: user?.user_info.username,
//       });
  
//       if (response.status === 200 && user) {
//         const { hunger, level, experience, experienceNeeded, totalExp } = response.data;
//         setHungerLevel(hunger);
//         addExperienceFeed(experience, experienceNeeded, level, totalExp);
        
//         // Ensure all required properties are included
//         const updatedUser: User = {
//           ...user,
//           user_pet_info: { ...user.user_pet_info, pet_hunger: hunger },
//           user_stats: { ...user.user_stats, experience, level, experienceNeeded, totalExp },
//           user_info: { ...user.user_info } // Ensure user_info is included and not undefined
//         };
        
//         mutate(updatedUser);
//       }
//     } catch (error) {
//       console.error('Error feeding pet:', error);
//     }
//   }, [user, addExperienceFeed, mutate]);

//   return {
//     user,
//     isLoading,
//     isError,
//     hungerLevel,
//     level,
//     experience,
//     experienceNeeded,
//     showLevelUp,
//     addExperienceFeed,
//     addExperiencePlay,
//     handleFeed,
//   };
// };