import { useEffect, useState } from 'react';
import { couple, images } from '../data/wedding';
import './EnvelopeIntro.css';

// Square sage envelope with a dense white floral filigree pattern
// across the face and a gold wax seal in the centre. Tap to open.
//
// If /public/envelope-floral.png exists, it's used as the envelope
// face image. Otherwise the SVG fallback (DenseFloral) renders.
export default function EnvelopeIntro({ onOpen }) {
  const [opening, setOpening] = useState(false);
  const [hasFloralImg, setHasFloralImg] = useState(false);

  // Probe for the optional override image without breaking the page
  useEffect(() => {
    if (!images.envelopeFloral) return;
    const img = new Image();
    img.onload = () => setHasFloralImg(true);
    img.onerror = () => setHasFloralImg(false);
    img.src = images.envelopeFloral;
  }, []);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(onOpen, 1300);
  };

  return (
    <div
      className={`envelope-screen ${opening ? 'is-opening' : ''}`}
      role="button"
      tabIndex={0}
      onClick={handleOpen}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleOpen()}
      aria-label="Tap to open invitation"
    >
      <SagePetals />

      <div className="envelope-stage">
        <div
          className={`envelope ${opening ? 'envelope--open' : ''} ${
            hasFloralImg ? 'envelope--photo' : ''
          }`}
        >
          {hasFloralImg ? (
            // Image override: render as a single full envelope face.
            // Skip the separate flap div (the image already contains
            // the fold + wax seal as part of its artwork).
            <img className="envelope-floral-img" src={images.envelopeFloral} alt="" />
          ) : (
            <>
              <DenseFloral />
              <div className="envelope-flap">
                <DenseFloralFlap />
              </div>
            </>
          )}
          <div className="envelope-seal">
            <span>{couple.initials}</span>
          </div>
        </div>

        <p className="envelope-eyebrow">You're Invited</p>
        <p className="envelope-hint">Tap the envelope to open your invitation</p>
      </div>
    </div>
  );
}

// ============================================
// Dense white floral filigree — original SVG.
// Vintage-botanical line art, mirrored across
// four quadrants for symmetry.
// ============================================
function DenseFloral() {
  return (
    <svg
      className="envelope-floral"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <defs>
        <g id="quad">
          {/* Main curving vine, top-left quadrant */}
          <path
            d="M 30 30 Q 80 60 120 50 Q 160 40 180 80 Q 195 110 175 140 Q 150 165 130 150 Q 100 130 85 100 Q 70 75 50 80 Q 35 88 30 100"
            stroke="#fff" strokeWidth="0.9" fill="none" opacity="0.95"
          />
          <path
            d="M 30 30 Q 65 50 80 90 Q 90 120 70 140 Q 50 150 35 130"
            stroke="#fff" strokeWidth="0.7" fill="none" opacity="0.8"
          />
          {/* Secondary inner sweep */}
          <path
            d="M 80 90 Q 110 110 130 150"
            stroke="#fff" strokeWidth="0.5" fill="none" opacity="0.7"
          />

          {/* Roses — multi-petal blooms */}
          <Rose cx={40} cy={40} r={18} />
          <Rose cx={120} cy={50} r={15} />
          <Rose cx={180} cy={80} r={14} />
          <Rose cx={150} cy={150} r={16} />
          <Rose cx={70} cy={130} r={12} />
          <Rose cx={100} cy={90} r={10} />

          {/* Botanical leaves with central vein */}
          <BotanicalLeaf x={75} y={65} r={-30} s={1.2} />
          <BotanicalLeaf x={95} y={55} r={20} s={1} />
          <BotanicalLeaf x={140} y={70} r={45} s={1.1} />
          <BotanicalLeaf x={160} y={100} r={75} s={1.3} />
          <BotanicalLeaf x={170} y={130} r={110} s={1} />
          <BotanicalLeaf x={125} y={130} r={150} s={1.1} />
          <BotanicalLeaf x={95} y={140} r={-160} s={1.2} />
          <BotanicalLeaf x={60} y={110} r={-100} s={1} />
          <BotanicalLeaf x={50} y={75} r={-60} s={1.1} />
          <BotanicalLeaf x={30} y={55} r={-30} s={0.9} />
          <BotanicalLeaf x={55} y={140} r={-130} s={0.9} />

          {/* Tiny buds & filler dots */}
          {[
            [85, 80], [105, 75], [125, 80], [145, 95], [155, 115],
            [140, 130], [115, 145], [85, 145], [60, 120], [55, 95],
            [70, 50], [115, 35], [165, 65], [180, 110], [175, 145],
            [25, 90], [40, 130], [65, 165], [105, 165], [145, 170],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={1.4} fill="#fff" opacity="0.85" />
          ))}

          {/* Small "five-petal" wildflowers tucked into gaps */}
          <SmallBloom cx={110} cy={20} r={6} />
          <SmallBloom cx={20} cy={110} r={6} />
          <SmallBloom cx={155} cy={45} r={5} />
          <SmallBloom cx={45} cy={155} r={5} />
          <SmallBloom cx={175} cy={170} r={5} />
        </g>
      </defs>

      {/* Four mirrored quadrants */}
      <use href="#quad" />
      <use href="#quad" transform="translate(400 0) scale(-1 1)" />
      <use href="#quad" transform="translate(0 400) scale(1 -1)" />
      <use href="#quad" transform="translate(400 400) scale(-1 -1)" />

      {/* Centre rosette behind the seal */}
      <g transform="translate(200 200)" opacity="0.9">
        {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path
              d="M 0 0 Q 8 -28 0 -58 Q -8 -28 0 0 Z"
              fill="#fff" opacity="0.55"
            />
          </g>
        ))}
        {[0, 30, 60, 90, 120, 150].map((a) => (
          <line key={a} x1="0" y1="-66" x2="0" y2="-82"
                stroke="#fff" strokeWidth="0.8" opacity="0.7"
                transform={`rotate(${a})`} />
        ))}
        <circle r="9" fill="#fff" />
        <circle r="5" fill="#fff" />
      </g>
    </svg>
  );
}

// Layered rose: 4 concentric rings of petals at offset angles
function Rose({ cx, cy, r }) {
  return (
    <g transform={`translate(${cx} ${cy})`} opacity="0.95">
      {/* Outer ring — broad petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse key={`o-${a}`} cx="0" cy={-r * 0.62} rx={r * 0.45} ry={r * 0.85}
                 fill="#fff" opacity="0.92" transform={`rotate(${a})`} />
      ))}
      {/* Middle ring offset 22.5° */}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((a) => (
        <ellipse key={`m-${a}`} cx="0" cy={-r * 0.45} rx={r * 0.35} ry={r * 0.62}
                 fill="#fff" opacity="0.95" transform={`rotate(${a})`} />
      ))}
      {/* Inner curl */}
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={`i-${a}`} cx="0" cy={-r * 0.28} rx={r * 0.22} ry={r * 0.4}
                 fill="#fff" transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.16} fill="#fff" />
    </g>
  );
}

// Pointed leaf with central vein and curved side veins
function BotanicalLeaf({ x, y, r, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity="0.92">
      {/* Leaf body */}
      <path
        d="M 0 0 Q 5 -8, 4 -16 Q 2 -22, 0 -24 Q -2 -22, -4 -16 Q -5 -8, 0 0 Z"
        fill="#fff" opacity="0.85"
      />
      {/* Central vein */}
      <line x1="0" y1="-2" x2="0" y2="-22" stroke="#cfdec1" strokeWidth="0.35" opacity="0.8" />
      {/* Side veins */}
      <path d="M 0 -8 Q 2 -10 3 -12" stroke="#cfdec1" strokeWidth="0.3" fill="none" opacity="0.7" />
      <path d="M 0 -8 Q -2 -10 -3 -12" stroke="#cfdec1" strokeWidth="0.3" fill="none" opacity="0.7" />
      <path d="M 0 -14 Q 2 -16 3 -17" stroke="#cfdec1" strokeWidth="0.3" fill="none" opacity="0.7" />
      <path d="M 0 -14 Q -2 -16 -3 -17" stroke="#cfdec1" strokeWidth="0.3" fill="none" opacity="0.7" />
    </g>
  );
}

// Small 5-petal wildflower — used as filler
function SmallBloom({ cx, cy, r = 5 }) {
  return (
    <g transform={`translate(${cx} ${cy})`} opacity="0.85">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy={-r * 0.7} rx={r * 0.4} ry={r * 0.85}
                 fill="#fff" transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.25} fill="#fff" />
    </g>
  );
}

// Filigree extends onto the V-flap so the open envelope still looks rich
function DenseFloralFlap() {
  return (
    <svg
      className="flap-floral"
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <FilledFlower cx={60} cy={40} r={16} />
      <FilledFlower cx={120} cy={70} r={10} />
      <FilledFlower cx={340} cy={40} r={16} />
      <FilledFlower cx={280} cy={70} r={10} />
      <FilledFlower cx={200} cy={30} r={12} />
      <FilledFlower cx={170} cy={90} r={8} />
      <FilledFlower cx={230} cy={90} r={8} />

      <path d="M60 40 Q 100 60 120 70 Q 160 80 200 30" stroke="#fff" strokeWidth="0.9" fill="none" />
      <path d="M340 40 Q 300 60 280 70 Q 240 80 200 30" stroke="#fff" strokeWidth="0.9" fill="none" />
      <path d="M170 90 Q 200 110 230 90" stroke="#fff" strokeWidth="0.7" fill="none" />

      <SmallLeaf x={90} y={55} r={20} />
      <SmallLeaf x={310} y={55} r={-20} />
      <SmallLeaf x={150} y={60} r={-30} />
      <SmallLeaf x={250} y={60} r={30} />
    </svg>
  );
}

function FilledFlower({ cx, cy, r = 8 }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy={-r * 0.55}
          rx={r * 0.42}
          ry={r * 0.85}
          fill="#fff"
          opacity="0.95"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r={r * 0.28} fill="#fff" />
    </g>
  );
}

function SmallLeaf({ x, y, r }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path
        d="M0 0 Q 4 -8, 0 -16 Q -4 -8, 0 0 Z"
        fill="#fff"
        opacity="0.85"
      />
      <line x1="0" y1="0" x2="0" y2="-14" stroke="#fff" strokeWidth="0.5" />
    </g>
  );
}

// Drifting petals on the sage background behind the envelope
function SagePetals() {
  const petals = [
    { l: '6%',  s: '14px', d: '15s', delay: '0s' },
    { l: '22%', s: '12px', d: '17s', delay: '4s' },
    { l: '78%', s: '14px', d: '16s', delay: '2s' },
    { l: '92%', s: '12px', d: '18s', delay: '6s' },
  ];
  return (
    <>
      {petals.map((p, i) => (
        <span
          key={i}
          className="sage-petal"
          style={{
            left: p.l,
            fontSize: p.s,
            ['--d']: p.d,
            ['--delay']: p.delay,
          }}
        >
          🌸
        </span>
      ))}
    </>
  );
}
