// HungerBar.tsx
import React from 'react';

interface Props {
  hungerLevel: number;
}

const HungerBar: React.FC<Props> = ({ hungerLevel }) => {
  const getHungerColor = (level: number) => {
    if (level > 75) return '#4CAF50';
    if (level > 50) return '#FFC107';
    if (level > 25) return '#FF9800';
    return '#F44336';
  };

  const hungerColor = getHungerColor(hungerLevel);

  return (
    <div className="container-fluid p-0">
      <h3 className="custom-heading text-center mb-2">Hunger Bar</h3>
      <div className="row g-0">
        <div className="col-1"></div>
        <div className="col-10">
          <div
            className="progress"
            role="progressbar"
            aria-valuenow={hungerLevel}
            style={{ height: '40px', position: 'relative' }}>
            <div
              className="progress-bar"
              style={{
                width: `${hungerLevel}%`,
                transition: 'width 0.5s ease-in-out',
                backgroundColor: hungerColor,
              }}></div>
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'black',
                fontWeight: 'bold',
              }}>
              Fullness: {hungerLevel}%
            </div>
          </div>
        </div>
        <div className="col-1"></div>
      </div>
    </div>
  );
};

export default HungerBar;
