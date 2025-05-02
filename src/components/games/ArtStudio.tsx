
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ArtStudio.css';

const COLORS = [
  '#FF0000', '#FFA500', '#FFFF00', '#008000', 
  '#0000FF', '#4B0082', '#EE82EE', '#000000', 
  '#FFFFFF', '#FFC0CB', '#964B00', '#808080'
];

const BRUSH_SIZES = [2, 5, 10, 15, 20, 25];

const STICKERS = [
  '🌟', '🌈', '🌺', '🦋', '🐬', '🌙',
  '🌞', '🍀', '🎨', '🎭', '🦄', '🌸'
];

const ArtStudio = () => {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  const [tool, setTool] = useState('brush'); // brush, eraser, sticker
  const [selectedSticker, setSelectedSticker] = useState('🌟');

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const context = canvas.getContext('2d');
    
    if (!context) return;
    
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, canvas.width, canvas.height);
    setCtx(context);
  }, []);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    if (!canvasRef.current) return { offsetX: 0, offsetY: 0 };
    
    const rect = canvasRef.current.getBoundingClientRect();
    
    if ('touches' in e) {
      return {
        offsetX: e.touches[0].clientX - rect.left,
        offsetY: e.touches[0].clientY - rect.top
      };
    } else {
      return {
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top
      };
    }
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (!ctx) return;
    
    const { offsetX, offsetY } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY);
    setIsDrawing(true);

    if (tool === 'sticker') {
      ctx.font = `${brushSize * 2}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(selectedSticker, offsetX, offsetY);
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || tool === 'sticker' || !ctx) return;
    
    const { offsetX, offsetY } = getCoordinates(e);
    
    ctx.lineWidth = brushSize;
    ctx.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
    
    ctx.lineTo(offsetX, offsetY);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!ctx) return;
    ctx.closePath();
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    if (!ctx || !canvasRef.current) return;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  const saveDrawing = () => {
    if (!canvasRef.current) return;
    
    const link = document.createElement('a');
    link.download = 'my-artwork.png';
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <div className="art-studio">
      <button
        className="back-button"
        onClick={() => navigate('/games')}
      >
        ← Back to Games
      </button>

      <div className="art-header">
        <h1>Art Studio</h1>
      </div>

      <div className="art-workspace">
        <div className="toolbar">
          <div className="tool-section">
            <h3>Tools</h3>
            <div className="tool-buttons">
              <button
                className={`tool-btn ${tool === 'brush' ? 'active' : ''}`}
                onClick={() => setTool('brush')}
              >
                🖌️
              </button>
              <button
                className={`tool-btn ${tool === 'eraser' ? 'active' : ''}`}
                onClick={() => setTool('eraser')}
              >
                ⌫
              </button>
              <button
                className={`tool-btn ${tool === 'sticker' ? 'active' : ''}`}
                onClick={() => setTool('sticker')}
              >
                😊
              </button>
            </div>
          </div>

          <div className="tool-section">
            <h3>Colors</h3>
            <div className="color-palette">
              {COLORS.map((c) => (
                <div
                  key={c}
                  className={`color-option ${color === c ? 'active' : ''}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
          </div>

          <div className="tool-section">
            <h3>Brush Size</h3>
            <div className="brush-sizes">
              {BRUSH_SIZES.map((size) => (
                <div
                  key={size}
                  className={`brush-size ${brushSize === size ? 'active' : ''}`}
                  onClick={() => setBrushSize(size)}
                >
                  <div style={{ width: size, height: size }} />
                </div>
              ))}
            </div>
          </div>

          {tool === 'sticker' && (
            <div className="tool-section">
              <h3>Stickers</h3>
              <div className="sticker-palette">
                {STICKERS.map((sticker) => (
                  <button
                    key={sticker}
                    className={`sticker-option ${selectedSticker === sticker ? 'active' : ''}`}
                    onClick={() => setSelectedSticker(sticker)}
                  >
                    {sticker}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="action-buttons">
            <button
              className="action-btn clear"
              onClick={clearCanvas}
            >
              Clear All
            </button>
            <button
              className="action-btn save"
              onClick={saveDrawing}
            >
              Save Drawing
            </button>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          className="drawing-canvas"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseOut={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>
    </div>
  );
};

export default ArtStudio;
