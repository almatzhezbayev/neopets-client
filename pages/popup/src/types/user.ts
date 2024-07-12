export interface User {
  user_info: {
    username: string;
    balance: number;
  };
  user_pet_info: {
    pet_name: string;
    pet_species: string;
    pet_hunger: number;
  };
  user_stats: {
    level: number;
    experience: number;
    experienceNeeded: number;
    totalExp: number;
  };
}