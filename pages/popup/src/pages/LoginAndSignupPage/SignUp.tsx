import React, { useState, ChangeEvent, FormEvent } from 'react';
import './LoginSignup.css';

import userIcon from '../../assets/images/person.png';
import passwordIcon from '../../assets/images/password.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';

interface Props {
  handleNavigation: (pageName: string) => void;
  handleSubmitFrontend: () => void;
}

interface Errors {
  username?: string;
  password?: string;
  repeatPassword?: string;
}

const SignUp = ({ handleNavigation, handleSubmitFrontend }: Props) => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string>('');
  const [repeatPassword, setRepeatPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState<boolean>(false);
  const [isUsernameAvailable, setIsUsernameAvailable] = useState<boolean | null>(null);

  const handleUsernameChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const newUsername = e.target.value;
    setUsername(newUsername);
    setErrors(prev => ({ ...prev, username: undefined }));

    if (newUsername.length > 0) {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/check-username/${newUsername}`);
        setIsUsernameAvailable(response.data.available);
        if (!response.data.available) {
          setErrors(prev => ({ ...prev, username: 'Username is not available' }));
        }
      } catch (error) {
        console.error('Error checking username availability:', error);
      }
    } else {
      setIsUsernameAvailable(null);
    }
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    // Clear the password error when typing
    setErrors(prev => ({ ...prev, password: undefined }));
  };

  const handleRepeatPasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setRepeatPassword(e.target.value);
    if (e.target.value !== password) {
      setErrors(prev => ({ ...prev, repeatPassword: 'Passwords do not match' }));
    } else {
      setErrors(prev => ({ ...prev, repeatPassword: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {};
    if (!username.trim()) {
      newErrors.username = 'Username is required';
    } else if (isUsernameAvailable === false) {
      newErrors.username = 'Username is not available';
    }
    if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }
    if (password !== repeatPassword) {
      newErrors.repeatPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitBackend = async () => {
    try {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/signup`, {
        username: username,
        password: password,
      });
      setMessage('Form submitted successfully!');
      return true;
    } catch (error) {
      setMessage('Error submitting form. Please try again.');
      return false;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const success = await handleSubmitBackend();
      if (success) {
        handleSubmitFrontend();
      }
    }
  };

  return (
    <form className="container" onSubmit={handleSubmit}>
      <div className="header">
        <div className="text">Sign Up</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        <div className="input">
          <img src={userIcon} alt="User Icon" />
          <input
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
            type={showPassword ? 'text' : 'password'}
            placeholder="Password (min. 8 characters)"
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

        <div className="input">
          <img src={passwordIcon} alt="Password Icon" />
          <input
            type={showRepeatPassword ? 'text' : 'password'}
            placeholder="Confirm Password"
            value={repeatPassword}
            onChange={handleRepeatPasswordChange}
            aria-invalid={!!errors.repeatPassword}
            aria-describedby="repeat-password-error"
          />
          <FontAwesomeIcon
            icon={showRepeatPassword ? faEye : faEyeSlash}
            className="password-toggle"
            onClick={() => setShowRepeatPassword(!showRepeatPassword)}
          />
          {errors.repeatPassword && (
            <div id="repeat-password-error" className="error">
              {errors.repeatPassword}
            </div>
          )}
        </div>
      </div>
      <div className="submit-container">
        <button type="button" className="submit" onClick={() => handleNavigation('Login')}>
          Go to Login Page
        </button>
        <button type="submit" className="submit">
          Submit
        </button>
      </div>
      {message && <div className="message">{message}</div>}
    </form>
  );
};

export default SignUp;
