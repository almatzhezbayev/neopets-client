import axios from 'axios';
import { useState, useEffect } from 'react';
import './StatsPage.css';

interface stats {
  level: number;
  totalFed: number;
  totalPlayed: number;
  totalExp: number;
}

const StatsPage = () => {
  const [username, setUsername] = useState('');
  const [level, setLevel] = useState(0);
  const [totalFed, setTotalFed] = useState(0);
  const [totalPlayed, setTotalPlayed] = useState(0);
  const [totalExp, setTotalExp] = useState(0);

  useEffect(() => {
    chrome.storage.local.get(['username'], function (result) {
      setUsername(result.username);
    });
  }, []);

  const handleAction = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/stats', {
        params: {
          username: username,
        },
      });
      const { level: level, totalFed: totalFed, totalPlayed: totalPlayed, totalExp: totalExp } = response.data.stats;
      setLevel(level);
      setTotalFed(totalFed);
      setTotalPlayed(totalPlayed);
      setTotalExp(totalExp);
    } catch (error) {
      alert('error');
      console.log(error);
    }
  };

  useEffect(() => {
    if (username) {
      handleAction();
    }
  }, [username]);

  return (
    <div className="stats-container">
      <div className="header">
        <h2 className="text">Your Stats</h2>
        <div className="underline"></div>
      </div>

      <div className="stat-item">
        <span className="stat-label">Total Fed:</span> {totalFed}
      </div>
      <div className="stat-item">
        <span className="stat-label">Total Played:</span> {totalPlayed}
      </div>
      <div className="stat-item">
        <span className="stat-label">Current Level:</span> {level}
      </div>
      <div className="stat-item">
        <span className="stat-label">Total Exp:</span> {totalExp}
      </div>
    </div>
  );
};

export default StatsPage;
