import { useEffect, useRef, useState } from 'react';
import { wedding, couple } from '../data/wedding';
import './ScratchToReveal.css';

// Gold pill that the user "scratches" by dragging across it to reveal
// a hidden message underneath. Falls back to a tap-to-reveal on mobile.
// All original code — uses a <canvas> for the scratch effect.
export default function ScratchToReveal() {
  const canvasRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const scratchedRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      // Gold gradient overlay
      const g = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      g.addColorStop(0, '#e6b766');
      g.addColorStop(0.5, '#d4a017');
      g.addColorStop(1, '#b1801f');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, rect.width, rect.height);
      // Hint label
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = "600 14px 'Cinzel', serif";
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.letterSpacing = '4px';
      ctx.fillText('✦  SCRATCH TO REVEAL  ✦', rect.width / 2, rect.height / 2);
    };

    setup();
    window.addEventListener('resize', setup);
    return () => window.removeEventListener('resize', setup);
  }, []);

  const scratchAt = (x, y) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc((x - rect.left) * dpr, (y - rect.top) * dpr, 30 * dpr, 0, Math.PI * 2);
    ctx.fill();
    scratchedRef.current += 1;
    // After enough strokes, just fade the whole thing out
    if (scratchedRef.current > 18) setRevealed(true);
  };

  const onPointerMove = (e) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    scratchAt(e.clientX, e.clientY);
  };

  return (
    <section className="scratch-section">
      <div className="container scratch-container">
        <div className={`scratch-pill ${revealed ? 'is-revealed' : ''}`}>
          <div className="scratch-message">
            <p className="scratch-line-sm">Save the date</p>
            <p className="scratch-line-lg">{wedding.displayDateLong}</p>
            <p className="scratch-line-sm">
              {couple.groom} &amp; {couple.bride}
            </p>
          </div>
          <canvas
            ref={canvasRef}
            className="scratch-canvas"
            onPointerMove={onPointerMove}
            onPointerDown={(e) => scratchAt(e.clientX, e.clientY)}
            onClick={() => setRevealed(true)}
          />
        </div>
      </div>
    </section>
  );
}
