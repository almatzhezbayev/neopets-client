// import { useState, useEffect } from 'react';

// interface ExperienceConfig {
//   initialLevel: number;
//   initialExperience: number;
//   initialExperienceNeeded: number;
//   totalExp: number;
// }

// export const useExperienceSystem = ({
//   initialLevel,
//   initialExperience,
//   initialExperienceNeeded,
//   totalExp,
// }: ExperienceConfig) => {
//   const [level, setLevel] = useState(initialLevel);
//   const [experience, setExperience] = useState(initialExperience);
//   const [experienceNeeded, setExperienceNeeded] = useState(initialExperienceNeeded);
//   const [totalExperience, setTotalExperience] = useState(totalExp);
//   const [showLevelUp, setShowLevelUp] = useState(false);

//   const updateExperience = (newLevel: number, newExperience: number, newExperienceNeeded: number, newTotalExp: number) => {
//     if (newLevel > level) {
//       setShowLevelUp(true);
//     }
//     setLevel(newLevel);
//     setExperience(newExperience);
//     setExperienceNeeded(newExperienceNeeded);
//     setTotalExperience(newTotalExp);
//   };

//   useEffect(() => {
//     if (showLevelUp) {
//       const timer = setTimeout(() => {
//         setShowLevelUp(false);
//       }, 1000);
//       return () => clearTimeout(timer);
//     }
//     return () => {};
//   }, [showLevelUp]);

//   return { 
//     level, 
//     experience, 
//     experienceNeeded, 
//     totalExperience,
//     showLevelUp, 
//     updateExperience,  // We're now exposing this function
//   };
// };