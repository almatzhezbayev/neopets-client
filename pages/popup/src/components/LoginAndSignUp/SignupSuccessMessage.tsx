import React, { useEffect, useState } from 'react';
import './SignupSuccessMessage.css';

interface SignupSuccessMessageProps {
  show: boolean;
  onClose: () => void;
}

const SignupSuccessMessage: React.FC<SignupSuccessMessageProps> = ({ show, onClose }) => {
  const [isVisible, setIsVisible] = useState(show);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose();
      }, 1000); // Message will disappear after 2 seconds
      return () => clearTimeout(timer);
    }
    return () => {};
  }, [show, onClose]);

  if (!isVisible) return null;

  return (
    <div className="signup-success-overlay">
      <div className="signup-success-message">
        <h2>Account Created!</h2>
        <p>Your account has been successfully created.</p>
      </div>
    </div>
  );
};

export default SignupSuccessMessage;
