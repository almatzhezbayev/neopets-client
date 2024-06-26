import React, { useState, useEffect } from 'react';

const TestTabs = () => {
  const [tabNumber, setTabNumber] = useState<number | null>(null);
  const [pinned, setPinned] = useState<boolean | null>(null);

  useEffect(() => {
    // Define the listener function
    const handleTabs = (request: {
      type: string;
      tabNumber: React.SetStateAction<number | null>;
      data: boolean | ((prevState: boolean | null) => boolean | null) | null;
    }) => {
      if (request.type === 'tabNumber') {
        setTabNumber(request.tabNumber);
        console.log(tabNumber);
      }

      if (request.type === 'isPinned') {
        setPinned(request.data);
      }
    };

    // Add the listener
    chrome.runtime.onMessage.addListener(handleTabs);

    // Cleanup function to remove the listener
    return () => chrome.runtime.onMessage.removeListener(handleTabs);
  }, []); // Empty dependency array to run only once on mount

  return (
    <>
      <h1>{tabNumber}</h1>
      <h1>{pinned}</h1>
    </>
  );
};

export default TestTabs;
