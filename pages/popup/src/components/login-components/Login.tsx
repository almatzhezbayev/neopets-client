import React, { useState, ChangeEvent, MouseEvent } from 'react';
import './LoginSignup.css';

import userIcon from './Assets/person.png';
import passwordIcon from './Assets/password.png';
import Axios from 'axios';

interface Props {
  onSwitch: (action: string) => void;
  onSubmit?: (name: string, password: string) => void; // Optional prop for custom submit handling
}

interface Errors {
  name?: string;
  password?: string;
}

const Login = ({ onSubmit, onSwitch }: Props) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string>('');

  const validate = (): Errors => {
    const newErrors: Errors = {};
    // if (!email) {
    //   newErrors.email = 'Email is required';
    // } else if (!/\S+@\S+\.\S+/.test(email)) {
    //   newErrors.email = 'Email address is invalid';
    // }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };



  const handleSubmit = async (event: MouseEvent<HTMLButtonElement>) => {
    Axios.post('http://localhost:3001/api/login', {
      username: name,
      password: password,
    })
      .then(response => {
        setMessage('form submitted!');
      })
      .catch(error => {
        if (error.response.status !== 201) {
          setMessage('wrong credentials');
        }
      });
  };




  return (
    <div className="container">
      <div className="header">
        <div className="text">Login</div>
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
      <div className="forgot-password">
        Lost Password? <span>Click Here!</span>
      </div>
      <div className="submit-container">
        <button className="submit" onClick={() => onSwitch('Sign Up')}>
          Sign Up
        </button>
        <button className="submit" onClick={handleSubmit}>
          Login
        </button>
      </div>
      {message && <div className="message">{message}</div>}
    </div>
  );
};

export default Login;