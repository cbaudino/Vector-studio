
import React from 'react';
import { Button, ButtonGroup } from 'react-bootstrap';
import { useCanvas } from '../contexts/CanvasContext';

const Toolbar: React.FC = () => {
  const { activeTool, setActiveTool } = useCanvas();

  return (
    <div className="p-2 bg-light border-end h-100">
      <h5 className="text-center">Tools</h5>
      <ButtonGroup vertical className="w-100">
        <Button 
          variant={activeTool === 'select' ? 'primary' : 'outline-primary'} 
          onClick={() => setActiveTool('select')}
          className="mb-2"
        >
          Select
        </Button>
        <Button 
          variant={activeTool === 'rectangle' ? 'primary' : 'outline-primary'} 
          onClick={() => setActiveTool('rectangle')}
          className="mb-2"
        >
          Rectangle
        </Button>
      </ButtonGroup>
    </div>
  );
};

export default Toolbar;
