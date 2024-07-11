import { useUserData } from '../../hooks/useUserData';
import axios from 'axios';
import { useState, useEffect } from 'react';

interface stats {
  level: number;
  totalFed: number;
  totalPlayed: number;
  totalExp: number;
}

const StatsPage = () => {
  const APIURL = `${import.meta.env.VITE_API_BASE_URL}/api/user-pet-data` as string;
  const { user } = useUserData(APIURL);

  const [level, setLevel] = useState(0);
  const [totalFed, setTotalFed] = useState(0);
  const [totalPlayed, setTotalPlayed] = useState(0);
  const [totalExp, setTotalExp] = useState(0);

  const handleAction = async () => {
    try {
      const response = await axios.put<stats>('http://localhost:3001/api/stats', {
        username: user!.user_info.username,
      });
      const { level: level, totalFed: totalFed, totalPlayed: totalPlayed, totalExp: totalExp } = response.data;
      setLevel(level);
      setTotalFed(totalFed);
      setTotalPlayed(totalPlayed);
      setTotalExp(totalExp);
    } catch (error) {
      alert('error');
    }
  };

  useEffect(() => {
    handleAction();
  }, [user]);

  return (
    <>
      <div>How many times you fed your pet in total? {totalFed}</div>
      <div>How many times you played with your pet in total? {totalPlayed}</div>
      <div>Your current Level is {level}</div>
      <div>Your current totalExp is {totalExp}</div>
    </>
  );
};

export default StatsPage;
