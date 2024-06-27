import Draggable, { DraggableEvent, DraggableData } from 'react-draggable';
import { useState } from 'react';

interface Props {
  imageUrl: string;
}

const DraggableImage: React.FC<Props> = ({ imageUrl }: Props) => {
  const [deltaPosition, setDeltaPosition] = useState({ x: 0, y: 0 });

  const handleDrag = (e: DraggableEvent, ui: DraggableData) => {
    setDeltaPosition({
      x: deltaPosition.x + ui.deltaX,
      y: deltaPosition.y + ui.deltaY,
    });
  };

  return (
    <div>
      <Draggable onDrag={handleDrag}>
        <div className="box">
          <div>I track my deltas</div>
          <div>
            x: {deltaPosition.x.toFixed(0)}, y: {deltaPosition.y.toFixed(0)}
          </div>
          <div>
            <img src={imageUrl} alt="draggable" style={{ height: '200px', width: '200px' }}></img>
          </div>
        </div>
      </Draggable>
    </div>
  );
};

export default DraggableImage;
