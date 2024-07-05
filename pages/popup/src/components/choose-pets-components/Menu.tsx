import React, { useState, useEffect } from 'react';
import './Menu.css';
import axios from 'axios';

interface Props {
  handleNavigation: (pageName: string) => void;
}

const MenuSelection = ({ handleNavigation }: Props) => {
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const [username, setUsername] = useState<string>('');
  const circleCount: number = 6;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        setHighlightedIndex(prevIndex => (prevIndex - 1 + circleCount) % circleCount);
      } else if (event.key === 'ArrowRight') {
        setHighlightedIndex(prevIndex => (prevIndex + 1) % circleCount);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    chrome.storage.local.get(['username'], function (result) {
      if (result.username) {
        setUsername(result.username);
      }
    });
  }, []);

  const handleCircleClick = (index: number) => {
    setHighlightedIndex(index);
  };

  const choosePet = async (): Promise<void> => {
    try {
      const response = await axios.put<{ message: string; species: string }>('http://localhost:3001/api/chooseMenu', {
        username: username,
        species_index: highlightedIndex,
      });

      alert(`Pet chosen successfully! Your new pet is a ${response.data.species}.`);
      handleNavigation('MainPage');
    } catch (error) {
      console.error('Error choosing pet:', error);
      alert('Failed to choose pet. Please try again.');
    }
  };

  return (
    <div className="App">
      <h1 className="page-title">Choose Your Pet</h1>
      <div className="circle-container">
        {[...Array(circleCount)].map((_, index) => (
          <div key={index} className="circle-inner-container">
            {' '}
            {/* Correct placement of key */}
            <div
              role="button" // Indicate the div acts as a button
              className={`circle ${index === highlightedIndex ? 'highlighted' : ''}`}
              onClick={() => handleCircleClick(index)}
              tabIndex={0} // Make it focusable
              onKeyDown={event => event.key === 'Enter' && handleCircleClick(index)} // Trigger on Enter key
            ></div>
            <div className="type-name">Pet {index + 1}</div>
          </div>
        ))}
      </div>

      <button id="button" onClick={choosePet}>
        Choose Pet
      </button>
    </div>
  );
};

export default MenuSelection;
