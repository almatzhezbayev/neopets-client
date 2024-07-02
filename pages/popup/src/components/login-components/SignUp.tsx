import React, { useState, ChangeEvent, MouseEvent } from 'react';
import './LoginSignup.css';

import userIcon from './Assets/person.png';
import emailIcon from './Assets/email.png';
import passwordIcon from './Assets/password.png';
import Axios from 'axios';

interface Props {
  onSwitch: (action: string) => void;
}

interface Errors {
  name?: string;
  email?: string;
  password?: string;
}

const SignUp = ({ onSwitch }: Props) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string>('');

  const handleSubmit = async (event: MouseEvent<HTMLDivElement>) => {
    Axios.post('http://localhost:3001/api/signup', {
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
