'use client';

import { useRef, useEffect, useState } from 'react';
import { useCanvasStore } from '@/lib/canvas-store';
import { useNoteStore } from '@/lib/store';
import { Palette, Square, Circle, Pen, Eraser, Download, Trash2, Type, MousePointer2 } from 'lucide-react';
import { Button } from './ui/button';

interface CanvasObject {
  type: 'rectangle' | 'circle' | 'text';
  x: number;
  y: number;
  width?: number;
  height?: number;
  radius?: number;
  text?: string;
  color: string;
  strokeWidth: number;
  fontSize?: number;
}

export default function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const { isDrawing, tool, strokeColor, strokeWidth, setIsDrawing } = useCanvasStore();
  const { activeNoteId, getActiveNote, updateNote } = useNoteStore();
  const activeNote = getActiveNote();

  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [textMode, setTextMode] = useState(false);
  const [objects, setObjects] = useState<CanvasObject[]>([]);
  const [selectedObjectIndex, setSelectedObjectIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const colors = ['#000000', '#ffffff', '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];

  // Load canvas from saved data
  useEffect(() => {
    if (canvasRef.current && activeNote?.canvasData) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const img = new Image();
        img.onload = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
        };
        img.src = activeNote.canvasData;
      }
    }
  }, [activeNote?.canvasData]);

  const redrawCanvas = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw all objects
    objects.forEach((obj, index) => {
      ctx.strokeStyle = obj.color;
      ctx.fillStyle = obj.color;
      ctx.lineWidth = obj.strokeWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (obj.type === 'rectangle') {
        ctx.strokeRect(obj.x, obj.y, obj.width!, obj.height!);

        // Draw selection indicator
        if (index === selectedObjectIndex) {
          ctx.strokeStyle = '#007acc';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);
          ctx.strokeRect(obj.x - 5, obj.y - 5, obj.width! + 10, obj.height! + 10);
          ctx.setLineDash([]);
        }
      } else if (obj.type === 'circle') {
        ctx.beginPath();
        ctx.arc(obj.x, obj.y, obj.radius!, 0, Math.PI * 2);
        ctx.stroke();

        // Draw selection indicator
        if (index === selectedObjectIndex) {
          ctx.strokeStyle = '#007acc';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.arc(obj.x, obj.y, obj.radius! + 5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } else if (obj.type === 'text') {
        ctx.font = `${obj.fontSize}px Inter, sans-serif`;
        ctx.fillText(obj.text!, obj.x, obj.y);

        // Draw selection indicator
        if (index === selectedObjectIndex) {
          const metrics = ctx.measureText(obj.text!);
          ctx.strokeStyle = '#007acc';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);
          ctx.strokeRect(obj.x - 5, obj.y - obj.fontSize! - 5, metrics.width + 10, obj.fontSize! + 10);
          ctx.setLineDash([]);
        }
      }
    });
  };

  useEffect(() => {
    redrawCanvas();
  }, [objects, selectedObjectIndex]);

  const saveCanvas = () => {
    if (canvasRef.current && activeNote) {
      const dataURL = canvasRef.current.toDataURL();
      updateNote(activeNote.id, { canvasData: dataURL });
    }
  };

  const clearCanvas = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setObjects([]);
        setSelectedObjectIndex(null);
        saveCanvas();
      }
    }
  };

  const downloadCanvas = () => {
    if (canvasRef.current && activeNote) {
      const link = document.createElement('a');
      link.download = `${activeNote.title}.png`;
      link.href = canvasRef.current.toDataURL();
      link.click();
    }
  };

  const findObjectAtPosition = (x: number, y: number): number | null => {
    // Check in reverse order (top to bottom)
    for (let i = objects.length - 1; i >= 0; i--) {
      const obj = objects[i];

      if (obj.type === 'rectangle') {
        if (x >= obj.x && x <= obj.x + obj.width! && y >= obj.y && y <= obj.y + obj.height!) {
          return i;
        }
      } else if (obj.type === 'circle') {
        const distance = Math.sqrt(Math.pow(x - obj.x, 2) + Math.pow(y - obj.y, 2));
        if (distance <= obj.radius!) {
          return i;
        }
      } else if (obj.type === 'text') {
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.font = `${obj.fontSize}px Inter, sans-serif`;
            const metrics = ctx.measureText(obj.text!);
            if (x >= obj.x && x <= obj.x + metrics.width && y >= obj.y - obj.fontSize! && y <= obj.y) {
              return i;
            }
          }
        }
      }
    }
    return null;
  };

  const drawPreview = (x: number, y: number) => {
    if (!previewCanvasRef.current) return;

    const previewCanvas = previewCanvasRef.current;
    const ctx = previewCanvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);

    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'rectangle') {
      ctx.strokeRect(startPos.x, startPos.y, x - startPos.x, y - startPos.y);
    } else if (tool === 'circle') {
      const radius = Math.sqrt(Math.pow(x - startPos.x, 2) + Math.pow(y - startPos.y, 2));
      ctx.beginPath();
      ctx.arc(startPos.x, startPos.y, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (textMode && canvasRef.current) {
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const text = prompt('Enter text:');
      if (text) {
        const newObject: CanvasObject = {
          type: 'text',
          x,
          y,
          text,
          color: strokeColor,
          strokeWidth,
          fontSize: strokeWidth * 8
        };
        setObjects([...objects, newObject]);
        setTimeout(saveCanvas, 100);
      }
      setTextMode(false);
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (textMode) {
      handleCanvasClick(e);
      return;
    }

    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setStartPos({ x, y });

    if (tool === 'select') {
      const objectIndex = findObjectAtPosition(x, y);
      if (objectIndex !== null) {
        setSelectedObjectIndex(objectIndex);
        setIsDragging(true);
        const obj = objects[objectIndex];
        if (obj.type === 'rectangle') {
          setDragOffset({ x: x - obj.x, y: y - obj.y });
        } else if (obj.type === 'circle') {
          setDragOffset({ x: x - obj.x, y: y - obj.y });
        } else if (obj.type === 'text') {
          setDragOffset({ x: x - obj.x, y: y - obj.y });
        }
      } else {
        setSelectedObjectIndex(null);
      }
    } else if (tool === 'pen' || tool === 'eraser') {
      setIsDrawing(true);
    } else {
      setIsDrawing(true);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (tool === 'select' && isDragging && selectedObjectIndex !== null) {
      const newObjects = [...objects];
      const obj = newObjects[selectedObjectIndex];

      obj.x = x - dragOffset.x;
      obj.y = y - dragOffset.y;

      setObjects(newObjects);
      return;
    }

    if (!isDrawing || textMode) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'pen') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.beginPath();
      ctx.moveTo(startPos.x, startPos.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      setStartPos({ x, y });
    } else if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, strokeWidth * 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (tool === 'rectangle' || tool === 'circle') {
      drawPreview(x, y);
    }
  };

  const stopDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (tool === 'select' && isDragging) {
      setIsDragging(false);
      saveCanvas();
      return;
    }

    if (!isDrawing || !canvasRef.current || textMode) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (tool === 'rectangle') {
      const newObject: CanvasObject = {
        type: 'rectangle',
        x: Math.min(startPos.x, x),
        y: Math.min(startPos.y, y),
        width: Math.abs(x - startPos.x),
        height: Math.abs(y - startPos.y),
        color: strokeColor,
        strokeWidth
      };
      setObjects([...objects, newObject]);

      // Clear preview
      if (previewCanvasRef.current) {
        const previewCtx = previewCanvasRef.current.getContext('2d');
        if (previewCtx) {
          previewCtx.clearRect(0, 0, previewCanvasRef.current.width, previewCanvasRef.current.height);
        }
      }
      setTimeout(saveCanvas, 100);
    } else if (tool === 'circle') {
      const radius = Math.sqrt(Math.pow(x - startPos.x, 2) + Math.pow(y - startPos.y, 2));
      const newObject: CanvasObject = {
        type: 'circle',
        x: startPos.x,
        y: startPos.y,
        radius,
        color: strokeColor,
        strokeWidth
      };
      setObjects([...objects, newObject]);

      // Clear preview
      if (previewCanvasRef.current) {
        const previewCtx = previewCanvasRef.current.getContext('2d');
        if (previewCtx) {
          previewCtx.clearRect(0, 0, previewCanvasRef.current.width, previewCanvasRef.current.height);
        }
      }
      setTimeout(saveCanvas, 100);
    } else if (tool === 'pen' || tool === 'eraser') {
      saveCanvas();
    }

    setIsDrawing(false);
  };

  const getCursor = () => {
    if (textMode) return 'text';
    if (tool === 'select') return 'move';
    return 'crosshair';
  };

  const toolButtonStyle = (isActive: boolean) => ({
    padding: '8px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    background: isActive ? 'var(--primary)' : 'var(--card-hover)',
    color: isActive ? 'white' : 'var(--text-secondary)',
    boxShadow: isActive ? '0 2px 4px rgba(0,0,0,0.1)' : 'none'
  });

  if (!activeNote) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🎨</div>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '6px' }}>Select a note to start drawing</h2>
          <p style={{ fontSize: '0.75rem' }}>Choose a note from the sidebar or create a new drawing</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--background)', overflow: 'hidden' }}>
      {/* Canvas Toolbar */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--card)', padding: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button
              onClick={() => {
                useCanvasStore.getState().setTool('select');
                setTextMode(false);
              }}
              style={toolButtonStyle(tool === 'select' && !textMode)}
              title="Select & Move Objects"
            >
              <MousePointer2 style={{ width: '16px', height: '16px' }} />
            </button>
            <button
              onClick={() => {
                useCanvasStore.getState().setTool('pen');
                setTextMode(false);
              }}
              style={toolButtonStyle(tool === 'pen' && !textMode)}
              title="Pen"
            >
              <Pen style={{ width: '16px', height: '16px' }} />
            </button>
            <button
              onClick={() => {
                useCanvasStore.getState().setTool('rectangle');
                setTextMode(false);
              }}
              style={toolButtonStyle(tool === 'rectangle' && !textMode)}
              title="Rectangle"
            >
              <Square style={{ width: '16px', height: '16px' }} />
            </button>
            <button
              onClick={() => {
                useCanvasStore.getState().setTool('circle');
                setTextMode(false);
              }}
              style={toolButtonStyle(tool === 'circle' && !textMode)}
              title="Circle"
            >
              <Circle style={{ width: '16px', height: '16px' }} />
            </button>
            <button
              onClick={() => setTextMode(true)}
              style={toolButtonStyle(textMode)}
              title="Text"
            >
              <Type style={{ width: '16px', height: '16px' }} />
            </button>
            <button
              onClick={() => {
                useCanvasStore.getState().setTool('eraser');
                setTextMode(false);
              }}
              style={toolButtonStyle(tool === 'eraser' && !textMode)}
              title="Eraser"
            >
              <Eraser style={{ width: '16px', height: '16px' }} />
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Color Picker */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px',
                  borderRadius: '6px',
                  background: 'var(--card-hover)',
                  color: 'var(--text-secondary)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'color 0.2s'
                }}
                title="Color"
              >
                <Palette style={{ width: '16px', height: '16px' }} />
                <div
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '4px',
                    border: '2px solid var(--border)',
                    backgroundColor: strokeColor
                  }}
                />
              </button>

              {showColorPicker && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  marginTop: '6px',
                  right: 0,
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '6px',
                  padding: '8px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  zIndex: 10
                }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => {
                          useCanvasStore.getState().setStrokeColor(color);
                          setShowColorPicker(false);
                        }}
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '4px',
                          border: '2px solid var(--border)',
                          backgroundColor: color,
                          cursor: 'pointer',
                          transition: 'border-color 0.2s'
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Stroke Width */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--card-hover)',
              borderRadius: '6px',
              padding: '6px 12px'
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Size:</span>
              <input
                type="range"
                min="1"
                max="20"
                value={strokeWidth}
                onChange={(e) => useCanvasStore.getState().setStrokeWidth(Number(e.target.value))}
                style={{ width: '80px' }}
              />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-primary)', fontWeight: 500, width: '24px' }}>{strokeWidth}</span>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                onClick={clearCanvas}
                style={{
                  padding: '8px',
                  color: 'var(--text-secondary)',
                  background: 'transparent',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                title="Clear canvas"
              >
                <Trash2 style={{ width: '16px', height: '16px' }} />
              </button>
              <button
                onClick={downloadCanvas}
                style={{
                  padding: '8px',
                  color: 'var(--text-secondary)',
                  background: 'transparent',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                title="Download drawing"
              >
                <Download style={{ width: '16px', height: '16px' }} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div style={{ flex: 1, padding: '16px', overflow: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: 'white', borderRadius: '6px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', padding: '12px', position: 'relative' }}>
          <canvas
            ref={canvasRef}
            width={1000}
            height={600}
            style={{
              border: '1px solid var(--border)',
              borderRadius: '4px',
              cursor: getCursor(),
              position: 'absolute',
              top: '12px',
              left: '12px'
            }}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={() => {
              setIsDrawing(false);
              setIsDragging(false);
            }}
          />
          <canvas
            ref={previewCanvasRef}
            width={1000}
            height={600}
            style={{
              border: '1px solid transparent',
              borderRadius: '4px',
              pointerEvents: 'none',
              position: 'absolute',
              top: '12px',
              left: '12px'
            }}
          />
          <div style={{ width: '1000px', height: '600px', visibility: 'hidden' }} />
        </div>
      </div>
    </div>
  );
}
