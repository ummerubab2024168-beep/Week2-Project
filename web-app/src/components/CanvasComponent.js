'use client';
import { useRef, useEffect, useState } from 'react';
import { saveSketch, clearSketch } from '../app/actions';

export default function CanvasComponent({ taskId, initialSketch }) {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState('#ffffff'); // Color state
  const [size, setSize] = useState(2);           // Brush size state

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctxRef.current = ctx;

    if (initialSketch) {
      const img = new Image();
      img.src = initialSketch;
      img.onload = () => ctx.drawImage(img, 0, 0);
    }
  }, [initialSketch]);

  // Stroke properties update
  useEffect(() => {
    if (ctxRef.current) {
      ctxRef.current.strokeStyle = color;
      ctxRef.current.lineWidth = size;
    }
  }, [color, size]);

  const draw = (e) => {
    if (!drawing) return;
    const { clientX, clientY } = e;
    const rect = canvasRef.current.getBoundingClientRect();
    const ctx = ctxRef.current;
    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const handleSave = async () => {
    const dataURL = canvasRef.current.toDataURL();
    await saveSketch(taskId, dataURL);
    alert("Saved!");
  };

  const handleClear = async () => {
    ctxRef.current.clearRect(0, 0, 400, 200);
    await clearSketch(taskId);
  };

  return (
    <div className="border border-gray-800 rounded-xl p-4 bg-gray-900/40 mt-4">
      <div className="flex justify-between items-center mb-4 gap-2 flex-wrap">
        <h3 className="text-xs text-gray-400 uppercase tracking-widest">Whiteboard</h3>
        <div className="flex gap-2 items-center">
            {/* Color Picker */}
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-6 h-6 rounded cursor-pointer bg-transparent" />
            {/* Size Slider */}
            <input type="range" min="1" max="10" value={size} onChange={(e) => setSize(e.target.value)} className="w-16 accent-white" />
            <button onClick={handleClear} className="text-[10px] text-gray-500 border border-gray-700 px-2 py-1 rounded">CLR</button>
            <button onClick={handleSave} className="text-[10px] bg-white text-black px-2 py-1 rounded font-bold">SAVE</button>
        </div>
      </div>
      <canvas 
        ref={canvasRef} 
        width={400} 
        height={200} 
        className="bg-black cursor-crosshair rounded-lg border border-gray-800 touch-none w-full"
        onMouseDown={(e) => { setDrawing(true); ctxRef.current.beginPath(); ctxRef.current.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY); }}
        onMouseUp={() => setDrawing(false)}
        onMouseMove={draw}
        onMouseLeave={() => setDrawing(false)}
      />
    </div>
  );
}