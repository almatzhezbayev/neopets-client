import React, { useState, ChangeEvent, MouseEvent } from 'react';
import './LoginSignup.css';

import userIcon from './Assets/person.png';
import emailIcon from './Assets/email.png';
import passwordIcon from './Assets/password.png';
import Axios from 'axios';

interface Props {
  onSwitch: (action: string) => void;
  handleSubmitFrontend: () => void;
}

interface Errors {
  name?: string;
  email?: string;
  password?: string;
}

const SignUp = ({ onSwitch, handleSubmitFrontend }: Props) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string>('');

  const handleSubmitBackend = async () => {
    try {
      await Axios.post(import.meta.env.VITE_API_LOCAL_SIGNUP_URL, {
        username: name,
        password: password,
      });
      setMessage('Form submitted successfully!');
      return true;
    } catch (error) {
      setMessage('Error submitting form. Please try again.');
      return false;
    }
  };

  // const handleSubmitBackend = async () => {
  //   Axios.post(import.meta.env.VITE_API_LOCAL_SIGNUP_URL, {
  //     username: name,
  //     password: password,
  //   })
  //     .then(response => {
  //       onSwitch('login');
  //     })
  //     .catch(error => {
  //       if (error.response.status !== 201) {
  //         setMessage('wrong credentials');
  //       }
  //     });
  // };

  const handleSubmit = async () => {
    const success = await handleSubmitBackend();
    if (success) {
      handleSubmitFrontend();
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">Sign Up</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        <div className="input">
          <img src={userIcon} alt="User Icon" />
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
          />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>
        <div className="input">
          <img src={emailIcon} alt="Email Icon" />
          <input
            type="email"
            placeholder="Email ID"
            value={email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>
        <div className="input">
          <img src={passwordIcon} alt="Password Icon" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          />
          {errors.password && <div className="error">{errors.password}</div>}
        </div>
      </div>
      <div className="submit-container">
        <div className="submit" onClick={() => onSwitch('Login')}>
          Login
        </div>
        <div className="submit" onClick={handleSubmit}>
          Submit
        </div>
      </div>
      {message && <div className="message">{message}</div>}
    </div>
  );
};

export default SignUp;
