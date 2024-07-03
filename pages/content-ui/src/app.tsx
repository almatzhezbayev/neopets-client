import React, { useState, useEffect } from 'react';
import WalkingPet from './WalkingPet'; // Import the WalkingPet component

interface ExtensionMessage {
  action: string;
  petImage?: string;
}

const App: React.FC = () => {
  const [isWalking, setIsWalking] = useState(false);
  const [petImage, setPetImage] = useState('');

  useEffect(() => {
    console.log('content ui loaded');

    const messageListener = (message: ExtensionMessage) => {
      if (message.action === 'startWalking' && message.petImage) {
        setIsWalking(true);
        setPetImage(message.petImage);
      }
    };

    chrome.runtime.onMessage.addListener(messageListener);

    // Clean up the listener when the component unmounts
    return () => {
      chrome.runtime.onMessage.removeListener(messageListener);
    };
  }, []);

  const handleStopWalking = () => {
    setIsWalking(false);
    chrome.runtime.sendMessage({ action: 'stopWalking' });
  };

  return <>{isWalking && <WalkingPet isWalking={isWalking} petImage={petImage} onStopWalking={handleStopWalking} />}</>;
};

export default App;
