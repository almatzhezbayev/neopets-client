import React, { useState, ChangeEvent, MouseEvent } from 'react';
import './LoginSignup.css';

import emailIcon from '../LoginComponents/email.png';
import passwordIcon from '../LoginComponents/password.png';

interface LoginProps {
  onSwitch: (action: string) => void;
  onSubmit?: (email: string, password: string) => void; // Optional prop for custom submit handling
}

interface Errors {
  email?: string;
  password?: string;
}

const Login: React.FC<LoginProps> = ({ onSwitch, onSubmit }) => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string>('');

  const validate = (): Errors => {
    const newErrors: Errors = {};
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = async (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      if (onSubmit) {
        onSubmit(email, password);
      } else {
        try {
          setMessage('');
          const response = await fetch('https://run.mocky.io/v3/27d737a1-c432-4825-9f37-cc3f47274eaa', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password, action: 'Login' })
          });
          const data = await response.json();
          setMessage(data.message || 'Form submitted successfully!');
        } catch (error) {
          setMessage('An error occurred. Please try again.');
        }
      }
    }
  };

  return (
    <div className='container'>
      <div className='header'>
        <div className="text">Login</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        <div className="input">
          <img src={emailIcon} alt="Email Icon" />
          <input
            type="email"
            placeholder='Email ID'
            value={email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>
        <div className="input">
          <img src={passwordIcon} alt="Password Icon" />
          <input
            type="password"
            placeholder='Password'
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
        <div className='submit' onClick={() => onSwitch('Sign Up')}>
          Sign Up
        </div>
        <div className='submit' onClick={handleSubmit}>
          Submit
        </div>
      </div>
      {message && <div className="message">{message}</div>}
    </div>
  );
};

export default Login;