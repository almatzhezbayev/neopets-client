import { useState, useEffect } from 'react';
import './Menu.css';
import axios from 'axios';
import { speciesImageMap } from '@src/utils/petUtils';

interface Props {
  handleNavigation: (pageName: string) => void;
}

const MenuSelection = ({ handleNavigation }: Props) => {
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const [petName, setPetName] = useState<string>(''); // Add state for pet name
  const [petNameError, setPetNameError] = useState<string | null>(null); // State for error message
  const [username, setUsername] = useState<string>('');
  const petSpecies = Object.keys(speciesImageMap);
  const circleCount = petSpecies.length;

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
  }, [circleCount]);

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
      const response = await axios.put<{ message: string; species: string }>(
        `${import.meta.env.VITE_API_BASE_URL}/api/chooseMenu`,
        {
          username: username,
          species_index: highlightedIndex,
          name: petName,
        },
      );

      alert('Pet chosen successfully!');
      handleNavigation('MainPage');
    } catch (error) {
      console.error('Error choosing pet:', error);
      alert('Failed to choose pet. Please try again.');
    }
  };

  const handlePetNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPetName(event.target.value);
    setPetNameError(petName.length < 4 ? 'Name must be at least 4 characters long' : null); // Validate on change
  };

  return (
    <div className="App">
      <h1 className="page-title">Choose Your Pet</h1>
      <div className="circle-container">
        {petSpecies.map((species, index) => (
          <div key={species} className="circle-inner-container">
            <div
              role="button"
              className={`circle ${index === highlightedIndex ? 'highlighted' : ''}`}
              onClick={() => handleCircleClick(index)}
              tabIndex={0}
              onKeyDown={event => event.key === 'Enter' && handleCircleClick(index)}>
              <img src={speciesImageMap[species]} alt={species} className="pet-image" />
            </div>
            <div className="type-name">{petName || 'Your future Pet'}</div>
          </div>
        ))}
      </div>
      <input
        placeholder="Give a name to your pet"
        className="inputforPetName"
        value={petName}
        onChange={handlePetNameChange}
      />
      {petNameError && <p className="errorPetName">{petNameError}</p>} {/* Display error if any */}
      <button id="button" className="choosePetButton" onClick={choosePet} disabled={petNameError !== null}>
        Choose Pet
      </button>
    </div>
  );
};

export default MenuSelection;
