// Page-wide drifting flower petals. Fixed-position layer covering the
// whole viewport. 18 spans with randomised size / horizontal position /
// duration / delay — matches the reference's atmosphere exactly.

const EMOJI = ['🌸', '🌸', '🌸', '🌸', '🌼', '🌼', '🌿', '🌿', '🌿'];

function rand(min, max) { return min + Math.random() * (max - min); }

// Pre-generate once per module load so positions stay stable across re-renders
const SPRITES = Array.from({ length: 18 }).map((_, i) => ({
  emoji:    EMOJI[i % EMOJI.length],
  left:     rand(0, 100),
  size:     rand(14, 36),
  duration: rand(14, 28),
  delay:    rand(0, 12),
}));

export default function Petals() {
  return (
    <div className="petal-layer" aria-hidden>
      {SPRITES.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
