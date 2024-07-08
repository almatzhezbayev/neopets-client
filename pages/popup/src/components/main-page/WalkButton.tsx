import React from 'react';

interface Props {
  onClick: () => void;
}

const WalkButton: React.FC<Props> = ({ onClick }: Props) => {
  return (
    <button type="button" className="btn custom-button walk-button w-100" onClick={onClick} style={{ height: '50px' }}>
      Walk With Pet
    </button>
  );
};

export default WalkButton;
