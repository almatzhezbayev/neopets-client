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

  const petImages = [
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2cDRryYjBtHucO-krFCCD9aoNo-iyiaPMGw&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAjO5IyBXIzWO64D2uB7-ojpcdkm5f05qu3w&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKZNGSnTLmfct91uTtZyEZ0W18pM7XZvaph5OxcEjVoHyo_dx0VmZrK_iesPkUif3KKXM& usqp=CAU',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTolnvL21MGRxZNe8x_XX1TR3-5k8kmB3eaHg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjCb-OysbKTHu3Kx3RQoJT94EaYbwO_hHHAQ&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnyrhzrelHFkIBBwqkWIUeVFnTFvhA8GUNEA&s',
  ];

  const petNames = ['Aisha', 'Shoyru', 'Kacheek', 'Kougra', 'JubJub', 'Eyrie'];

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
        {petImages.map((image, index) => (
          <div key={index} className="circle-inner-container">
            <div
              role="button"
              className={`circle ${index === highlightedIndex ? 'highlighted' : ''}`}
              onClick={() => handleCircleClick(index)}
              tabIndex={0}
              onKeyDown={event => event.key === 'Enter' && handleCircleClick(index)}>
              <img src={image} alt={`${petNames[index]}`} className="pet-image" />
            </div>
            <div className="type-name">{petNames[index]}</div>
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
