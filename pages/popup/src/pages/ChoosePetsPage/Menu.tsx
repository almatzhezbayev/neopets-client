import { useState, useEffect } from 'react';
import './Menu.css';
import axios from 'axios';
import { speciesImageMap } from '@src/utils/petUtils';

interface Props {
  handleNavigation: (pageName: string) => void;
}

const MenuSelection = ({ handleNavigation }: Props) => {
  const [highlightedIndex, setHighlightedIndex] = useState<number>(0);
  const [petName, setPetName] = useState<string>('');
  const [petNameError, setPetNameError] = useState<string | null>(null);
  const [confirmationMessage, setConfirmationMessage] = useState<string | null>(null);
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
    if (petName.trim() === '') {
      setPetNameError('You Must Name Your Pet');
      return;
    }

    try {
      const response = await axios.put<{ message: string; species: string }>(
        `${import.meta.env.VITE_API_BASE_URL}/api/chooseMenu`,
        {
          username: username,
          species_index: highlightedIndex,
          name: petName,
        },
      );
      setConfirmationMessage(`Congratulations! You've adopted ${petName}, a ${response.data.species}!`);
    } catch (error) {
      console.error('Error choosing pet:', error);
      setConfirmationMessage('Failed to choose pet. Please try again.');
    }
  };

  const handlePetNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newName = event.target.value;
    setPetName(newName);
    setPetNameError(null);
  };

  const handleConfirmationClose = () => {
    setConfirmationMessage(null);
    handleNavigation('MainPage');
  };

  return (
    <div className="App">
      <h1 className="page-title">Create Your Pet</h1>
      <p className="instruction">Select a species and give your pet a name</p>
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
            <div className="type-name">{species}</div>
          </div>
        ))}
      </div>
      <div className="input-container">
        <label htmlFor="petName" className="input-label">
          Name Your Pet:
        </label>
        <input
          id="petName"
          placeholder="Enter pet name"
          className="inputforPetName"
          value={petName}
          onChange={handlePetNameChange}
        />
        {petNameError && <div className="errorPetName">{petNameError}</div>}
      </div>
      <button id="button" className="choosePetButton" onClick={choosePet}>
        Create Pet
      </button>
      {confirmationMessage && (
        <div
          className="confirmation-overlay"
          onClick={handleConfirmationClose}
          onKeyDown={e => e.key === 'Enter' && handleConfirmationClose()}
          role="button"
          tabIndex={0}>
          <div
            className="confirmation-message"
            onClick={e => e.stopPropagation()}
            onKeyDown={e => e.stopPropagation()}
            role="presentation">
            {confirmationMessage}
            <button className="confirm-button" onClick={handleConfirmationClose}>
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuSelection;
