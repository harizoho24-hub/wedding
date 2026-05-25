import { useEffect, useState } from 'react';
import { images } from '../data/wedding';

// If /public/ganesh.png exists, render it. Otherwise fall back to
// the original SVG Ganesha drawing (kept below).
export default function Ganesha({ size = 90 }) {
  const [hasImg, setHasImg] = useState(false);

  useEffect(() => {
    if (!images.ganesh) return;
    const img = new Image();
    img.onload = () => setHasImg(true);
    img.onerror = () => setHasImg(false);
    img.src = images.ganesh;
  }, []);

  if (hasImg) {
    return (
      <img
        src={images.ganesh}
        alt="Ganesha"
        width={size}
        height={size}
        style={{ display: 'block', objectFit: 'contain' }}
      />
    );
  }

  return <GaneshaSVG size={size} />;
}

// Stylized Ganesha symbol — original SVG fallback.
function GaneshaSVG({ size = 90 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-label="Ganesha"
      role="img"
    >
      <circle cx="60" cy="60" r="54" stroke="#d4a017" strokeWidth="0.8" opacity="0.45" />
      <circle cx="60" cy="60" r="48" stroke="#d4a017" strokeWidth="0.5" opacity="0.3" />
      <path d="M40 28 Q50 14 60 24 Q70 14 80 28 L80 36 L40 36 Z" fill="#c45e0a" />
      <circle cx="60" cy="20" r="3" fill="#d4a017" />
      <circle cx="60" cy="14" r="1.5" fill="#d4a017" />
      <path d="M44 28 L46 22 L48 28 Z" fill="#d4a017" />
      <path d="M52 28 L54 20 L56 28 Z" fill="#d4a017" />
      <path d="M64 28 L66 20 L68 28 Z" fill="#d4a017" />
      <path d="M72 28 L74 22 L76 28 Z" fill="#d4a017" />
      <ellipse cx="60" cy="50" rx="22" ry="20" fill="#e67a1f" />
      <path d="M60 38 L60 46" stroke="#fff" strokeWidth="1.2" />
      <circle cx="60" cy="42" r="1.4" fill="#9b1c3a" />
      <ellipse cx="38" cy="52" rx="6" ry="10" fill="#e67a1f" />
      <ellipse cx="82" cy="52" rx="6" ry="10" fill="#e67a1f" />
      <circle cx="52" cy="48" r="2" fill="#2c1810" />
      <circle cx="68" cy="48" r="2" fill="#2c1810" />
      <path d="M60 54 Q 58 64 64 70 Q 70 74 66 80 Q 62 84 58 80"
            stroke="#e67a1f" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M40 70 Q 60 78 80 70 L 86 102 Q 60 110 34 102 Z" fill="#f5b942" />
      <path d="M40 70 Q 60 78 80 70 L 84 88 Q 60 96 36 88 Z" fill="#c45e0a" opacity="0.6" />
      <ellipse cx="34" cy="78" rx="4" ry="6" fill="#e67a1f" />
      <ellipse cx="86" cy="78" rx="4" ry="6" fill="#e67a1f" />
      <g transform="translate(60 108)">
        {[-30, -15, 0, 15, 30].map((a, i) => (
          <ellipse key={i} cx="0" cy="0" rx="4" ry="6" fill="#f3b889"
                   transform={`rotate(${a}) translate(0 -3)`} />
        ))}
      </g>
    </svg>
  );
}
