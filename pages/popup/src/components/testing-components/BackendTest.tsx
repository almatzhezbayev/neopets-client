import { useState } from 'react';
import axios from 'axios';
import HungerBarAndFeedButton from '../main-page-components/HungerBarAndFeedButton';

const BackendTest = () => {
  const [num, setNum] = useState(1);

  const addUser = () => {
    axios
      .post(import.meta.env.VITE_API_LOCAL_SIGNUP_URL, {
        username: 'testUser ' + num,
        password: 'testPassword ' + num,
        pet: {
          species: 'testSpecies',
          hunger: 55,
        },
      })
      .then(response => {
        // Handle success
        console.log('User added successfully:', response.data);
      })
      .catch(error => {
        // Handle error
        console.error('Error adding user:', error);
      });

    setNum(num + 1);
  };

  const getUser = () => {
    axios
      .get(import.meta.env.VITE_API_LOCAL_READ_URL)
      .then(response => {
        // Log the response data to the console
        console.log('Data received:', response.data);
      })
      .catch(error => {
        // Log any errors to the console
        console.error('Error fetching data:', error);
      });
  };

  return (
    <div>
      <h1 className="text-center">BackendTest</h1>
      <button type="button" className="btn btn-primary mr-3" onClick={addUser}>
        Add User
      </button>
      <button type="button" className="btn btn-primary mr-3" onClick={getUser}>
        Get User
      </button>
      <HungerBarAndFeedButton
        onFeed={() => console.log('Fed')}
        decr={1}
        ms={100000}
        feedingIncr={10}
        initialPetHunger={55}></HungerBarAndFeedButton>
    </div>
  );
};

export default BackendTest;
