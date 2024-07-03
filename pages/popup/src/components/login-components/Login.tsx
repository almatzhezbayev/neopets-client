import React, { useState, ChangeEvent, MouseEvent } from 'react';
import './LoginSignup.css';
import Axios from 'axios';

import userIcon from './Assets/person.png';
import passwordIcon from './Assets/password.png';

interface Props {
  onSwitch: (action: string) => void;
  onSubmit?: (email: string, password: string) => void; // Optional prop for custom submit handling
}

interface Errors {
  email?: string;
  password?: string;
}

const Login = ({ onSubmit, onSwitch }: Props) => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string>('');

  // const validate = (): Errors => {
  //   const newErrors: Errors = {};
  //   if (!email) {
  //     newErrors.email = 'Email is required';
  //   } else if (!/\S+@\S+\.\S+/.test(email)) {
  //     newErrors.email = 'Email address is invalid';
  //   }
  //   if (!password) {
  //     newErrors.password = 'Password is required';
  //   } else if (password.length < 6) {
  //     newErrors.password = 'Password must be at least 6 characters';
  //   }
  //   return newErrors;
  // };

  const handleSubmit = async (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    try {
      const response = await Axios.post('http://localhost:3001/api/login', { username, password });
      const token = response.data.token;
      alert('Login successful');
      setUsername('');
      setPassword('');
      window.location.reload();
      localStorage.setItem('token', token);
    } catch (error) {
      console.log('Login Error', error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">Login</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        <div className="input">
          <img src={userIcon} alt="Email Icon" />
          <input
            type="email"
            placeholder="username"
            value={username}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
          />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>
        <div className="input">
          <img src={passwordIcon} alt="Password Icon" />
          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          />
          {errors.password && <div className="error">{errors.password}</div>}
        </div>
      </div>
      <div className="submit-container">
        <button className="submit" onClick={handleSubmit}>
          Login
        </button>
      </div>
      <div className="forgot-password">New here?</div>
      <div className="login" onClick={() => onSwitch('Sign Up')}>
        Sign Up
      </div>
      {message && <div className="message">{message}</div>}
    </div>
  );
};
export default Login;
