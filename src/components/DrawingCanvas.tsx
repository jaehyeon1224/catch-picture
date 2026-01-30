import { useRef, useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import type { DrawingCanvasHandle, DrawingCanvasProps } from '../types/canvas';
import './DrawingCanvas.css';

const DrawingCanvas = forwardRef<DrawingCanvasHandle, DrawingCanvasProps>(
  ({ onClear }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [context, setContext] = useState<CanvasRenderingContext2D | null>(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 캔버스 초기화
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'black';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      setContext(ctx);
    }, []);

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!context) return;
      
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      setIsDrawing(true);
      context.beginPath();
      context.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!isDrawing || !context) return;

      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      context.lineTo(e.clientX - rect.left, e.clientY - rect.top);
      context.stroke();
    };

    const stopDrawing = () => {
      if (!context) return;
      setIsDrawing(false);
      context.closePath();
    };

    const handleClear = () => {
      if (!context || !canvasRef.current) return;
      
      context.fillStyle = 'white';
      context.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      onClear();
    };

    const getImageData = (): string => {
      if (!canvasRef.current) return '';
      return canvasRef.current.toDataURL('image/png');
    };

    useImperativeHandle(ref, () => ({
      getImageData,
      clear: handleClear,
    }));

    return (
      <div className="canvas-container">
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="drawing-canvas"
        />
        <button onClick={handleClear} className="clear-button">
          지우기
        </button>
      </div>
    );
  }
);

DrawingCanvas.displayName = 'DrawingCanvas';

export default DrawingCanvas;
