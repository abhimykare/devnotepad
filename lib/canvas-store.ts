import { create } from 'zustand';

export type DrawingTool = 'pen' | 'rectangle' | 'circle' | 'eraser' | 'select';

export interface CanvasStore {
  isDrawing: boolean;
  tool: DrawingTool;
  strokeColor: string;
  strokeWidth: number;
  setIsDrawing: (drawing: boolean) => void;
  setTool: (tool: DrawingTool) => void;
  setStrokeColor: (color: string) => void;
  setStrokeWidth: (width: number) => void;
}

export const useCanvasStore = create<CanvasStore>((set) => ({
  isDrawing: false,
  tool: 'pen',
  strokeColor: '#000000',
  strokeWidth: 2,
  setIsDrawing: (drawing) => set({ isDrawing: drawing }),
  setTool: (tool) => set({ tool }),
  setStrokeColor: (color) => set({ strokeColor: color }),
  setStrokeWidth: (width) => set({ strokeWidth: width }),
}));