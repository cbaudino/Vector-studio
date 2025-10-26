
import React, { useRef, useEffect } from 'react';
import { fabric } from 'fabric';
import { useCanvas } from '../contexts/CanvasContext';

const CanvasComponent: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { canvas, setCanvas, activeTool, setActiveTool } = useCanvas();

  // Initialize canvas and set it in the context
  useEffect(() => {
    if (canvasRef.current) {
      const newCanvas = new fabric.Canvas(canvasRef.current, {
        backgroundColor: '#f0f0f0',
      });
      
      const resizeCanvas = () => {
        const container = canvasRef.current?.parentElement;
        if (container) {
          newCanvas.setWidth(container.clientWidth);
          newCanvas.setHeight(container.clientHeight);
          newCanvas.renderAll();
        }
      };

      resizeCanvas();
      setCanvas(newCanvas);

      window.addEventListener('resize', resizeCanvas);

      return () => {
        window.removeEventListener('resize', resizeCanvas);
        newCanvas.dispose();
      };
    }
  }, [setCanvas]);

  // Handle shape creation on click
  useEffect(() => {
    if (!canvas) return;

    const handleMouseDown = (o: fabric.IEvent) => {
      if (activeTool === 'rectangle') {
        const pointer = canvas.getPointer(o.e);
        const rect = new fabric.Rect({
          left: pointer.x,
          top: pointer.y,
          fill: 'blue',
          width: 50,
          height: 50,
          originX: 'center',
          originY: 'center'
        });
        canvas.add(rect);
        canvas.renderAll();
        // Set tool back to select after drawing
        setActiveTool('select'); 
      }
    };

    canvas.on('mouse:down', handleMouseDown);

    return () => {
      canvas.off('mouse:down', handleMouseDown);
    };
  }, [canvas, activeTool, setActiveTool]);

  return <canvas ref={canvasRef} />;
};

export default CanvasComponent;
