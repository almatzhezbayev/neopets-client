import React, { useState, ChangeEvent, FormEvent } from 'react';
import './LoginSignup.css';
import axios from 'axios';

import userIcon from '../../assets/images/person.png';
import passwordIcon from '../../assets/images/password.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

interface Props {
  handleNavigation: (pageName: string) => void;
}

interface Errors {
  username?: string;
  password?: string;
}

const Login = ({ handleNavigation }: Props) => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleUsernameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
    setErrors(prev => ({ ...prev, username: undefined }));
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setErrors(prev => ({ ...prev, password: undefined }));
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};
    if (!username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validateForm()) {
      try {
        const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/login`, { username, password });
        if (response.status === 200 && response.data.token) {
          const { token, hasPet } = response.data;
          chrome.storage.local.set({ token: token, username: username }, function () {
            console.log('User data stored');
          });
          if (hasPet) {
            handleNavigation('MainPage');
          } else {
            handleNavigation('Menu');
          }
        } else {
          setMessage('Login failed. Please check your credentials and try again.');
        }
      } catch (error) {
        console.log('Login Error', error);
        setMessage('Login failed. Please check your credentials and try again.');
      }
    }
  };

  return (
    <form className="container" onSubmit={handleSubmit}>
      <div className="header">
        <div className="text">Login</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        <div className="input">
          <img src={userIcon} alt="Username Icon" />
          <input
            id="username"
            type="text"
            placeholder="Username"
            value={username}
            onChange={handleUsernameChange}
            aria-invalid={!!errors.username}
            aria-describedby="username-error"
          />
          {errors.username && (
            <div id="username-error" className="error">
              {errors.username}
            </div>
          )}
        </div>
        <div className="input">
          <img src={passwordIcon} alt="Password Icon" />
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={handlePasswordChange}
            aria-invalid={!!errors.password}
            aria-describedby="password-error"
          />
          <FontAwesomeIcon
            icon={showPassword ? faEye : faEyeSlash}
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          />
          {errors.password && (
            <div id="password-error" className="error">
              {errors.password}
            </div>
          )}
        </div>
      </div>
      <div className="submit-container">
        <button type="button" className="submit" onClick={() => handleNavigation('SignUp')}>
          New Here? Sign Up
        </button>
        <button type="submit" className="submit">
          Login
        </button>
      </div>
      {message && (
        <div className="message" role="alert">
          {message}
        </div>
      )}
    </form>
  );
};

export default Login;
