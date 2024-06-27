import { useState, useEffect } from 'react';

export default function App() {
  useEffect(() => {
    console.log('content ui loaded');
  }, []);

  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        backgroundColor: '#f0f0f0',
        padding: '10px',
        borderRadius: '5px',
        zIndex: 9999,
      }}>
      <h1>Hello from my extension!</h1>
      <button onClick={() => setCount(count => count + 1)}>Count is: {count}</button>
    </div>
  );
}
