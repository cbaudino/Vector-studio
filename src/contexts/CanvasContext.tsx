
import React, { createContext, useState, useContext } from 'react';
import { fabric } from 'fabric';

interface ICanvasContext {
  canvas: fabric.Canvas | null;
  setCanvas: (canvas: fabric.Canvas) => void;
  activeTool: string;
  setActiveTool: (tool: string) => void;
}

const CanvasContext = createContext<ICanvasContext | null>(null);

export const CanvasProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [activeTool, setActiveTool] = useState<string>('select');

  return (
    <CanvasContext.Provider value={{ canvas, setCanvas, activeTool, setActiveTool }}>
      {children}
    </CanvasContext.Provider>
  );
};

export const useCanvas = () => {
  const context = useContext(CanvasContext);
  if (!context) {
    throw new Error('useCanvas must be used within a CanvasProvider');
  }
  return context;
};
