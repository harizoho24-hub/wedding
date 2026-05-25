import { useEffect, useState } from 'react';
import './Countdown.css';

// Live ticking countdown to the wedding date.
// Stops at zero — no negative numbers shown.
function diff(targetMs) {
  const d = Math.max(0, targetMs - Date.now());
  return {
    days:    Math.floor(d / 86400000),
    hours:   Math.floor((d / 3600000) % 24),
    minutes: Math.floor((d / 60000) % 60),
    seconds: Math.floor((d / 1000) % 60),
  };
}

export default function Countdown({ targetIso }) {
  const targetMs = new Date(targetIso).getTime();
  const [t, setT] = useState(() => diff(targetMs));

  useEffect(() => {
    const id = setInterval(() => setT(diff(targetMs)), 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  const cells = [
    { label: 'Days',    value: t.days },
    { label: 'Hours',   value: t.hours },
    { label: 'Minutes', value: t.minutes },
    { label: 'Seconds', value: t.seconds },
  ];

  return (
    <div className="countdown" role="timer" aria-label="Time until the wedding">
      {cells.map((c) => (
        <div className="cd-cell" key={c.label}>
          <div className="cd-value">{String(c.value).padStart(2, '0')}</div>
          <div className="cd-label">{c.label}</div>
        </div>
      ))}
    </div>
  );
}
