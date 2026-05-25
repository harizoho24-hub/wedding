import { useEffect, useRef, useState } from 'react';
import { wedding } from '../data/wedding';
import SectionDivider from './SectionDivider';
import { burstConfetti } from '../utils/confetti';
import './SaveTheDate.css';

// Scratch-to-reveal card: a gold canvas covers the SAVE THE DATE text.
// Dragging across erases the gold layer; once ~20 brush strokes have
// landed the rest fades and the countdown grid below appears.
export default function SaveTheDate() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="std-section">
      <CornerEmojis />

      <div className="std-inner">
        <SectionDivider />

        <ScratchCard
          label="SAVE THE DATE"
          highlight={wedding.displayDateLong}
          onReveal={() => setRevealed(true)}
        />

        {revealed && <Countdown targetIso={wedding.isoDate} />}
      </div>
    </section>
  );
}

function ScratchCard({ label, highlight, onReveal }) {
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const scratchedRef = useRef(0);
  const firedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));

    const paint = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width  = Math.round(r.width  * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const g = ctx.createLinearGradient(0, 0, r.width, r.height);
      g.addColorStop(0,    '#e6b766');
      g.addColorStop(0.5,  '#d4a017');
      g.addColorStop(1,    '#b1801f');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, r.width, r.height);

      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.font = "600 13px 'Cinzel', serif";
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✦  SCRATCH TO REVEAL  ✦', r.width / 2, r.height / 2);
    };

    paint();
    const onResize = () => paint();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const fireReveal = () => {
    if (firedRef.current) return;
    firedRef.current = true;
    setRevealed(true);
    onReveal?.();

    // Burst confetti from the centre of the card
    const r = cardRef.current?.getBoundingClientRect();
    if (r) {
      burstConfetti({
        origin: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
        count: 60,
      });
    }
  };

  const eraseAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    const r = canvas.getBoundingClientRect();
    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    const x = (clientX - r.left) * dpr;
    const y = (clientY - r.top)  * dpr;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 36 * dpr, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    scratchedRef.current += 1;
    if (scratchedRef.current > 20) fireReveal();
  };

  const onPointerMove = (e) => {
    if (e.pointerType === 'mouse' && e.buttons !== 1) return;
    eraseAt(e.clientX, e.clientY);
  };

  return (
    <div ref={cardRef} className={`std-card ${revealed ? 'is-revealed' : ''}`}>
      <div className="std-card-bg">
        <p className="std-label">{label}</p>
        <p className="std-date">{highlight}</p>
      </div>
      <canvas
        ref={canvasRef}
        className="std-canvas"
        aria-label="Scratch to reveal the save the date"
        onPointerDown={(e) => eraseAt(e.clientX, e.clientY)}
        onPointerMove={onPointerMove}
        onTouchMove={(e) => e.preventDefault()}
      />
    </div>
  );
}

function Countdown({ targetIso }) {
  const target = new Date(targetIso).getTime();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  const d  = Math.floor(diff / 86_400_000);
  const h  = Math.floor((diff % 86_400_000) / 3_600_000);
  const m  = Math.floor((diff % 3_600_000)  / 60_000);
  const s  = Math.floor((diff % 60_000) / 1_000);

  return (
    <div className="std-countdown is-visible">
      <CountBox value={d} label="Days" />
      <CountBox value={h} label="Hours" />
      <CountBox value={m} label="Minutes" />
      <CountBox value={s} label="Seconds" />
    </div>
  );
}

function CountBox({ value, label }) {
  return (
    <div className="cb">
      <div className="cb-square">
        <span className="cb-val">{String(value).padStart(2, '0')}</span>
      </div>
      <span className="cb-label">{label}</span>
    </div>
  );
}

function CornerEmojis() {
  return (
    <>
      <span className="corner-emoji corner-tl">🌿</span>
      <span className="corner-emoji corner-tr">🌸</span>
      <span className="corner-emoji corner-bl">🌼</span>
      <span className="corner-emoji corner-br">🌿</span>
    </>
  );
}
