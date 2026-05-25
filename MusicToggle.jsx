import { useEffect, useRef, useState } from 'react';
import './MusicToggle.css';

// Floating bottom-right button that plays / mutes the background loop.
// Auto-starts on mount (the envelope tap counts as the user gesture
// that unlocks audio playback in modern browsers). Falls back to a
// muted state if autoplay is blocked — the user can tap to start.
export default function MusicToggle({ src = '/background.mp3' }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [hasAudio, setHasAudio] = useState(true);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;

    const onErr = () => setHasAudio(false);
    a.addEventListener('error', onErr);

    // Try to autoplay; if blocked, stay muted and let the user tap.
    a.volume = 0.6;
    a.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));

    return () => a.removeEventListener('error', onErr);
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => setHasAudio(false));
    }
  };

  if (!hasAudio) return null;

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" />
      <button
        className={`music-toggle ${playing ? 'is-playing' : ''}`}
        onClick={toggle}
        aria-label={playing ? 'Mute background music' : 'Unmute background music'}
        title={playing ? 'Mute background music' : 'Unmute background music'}
      >
        {playing ? <Volume /> : <VolumeOff />}
      </button>
    </>
  );
}

function Volume() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    </svg>
  );
}

function VolumeOff() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <line x1="23" y1="9" x2="17" y2="15"/>
      <line x1="17" y1="9" x2="23" y2="15"/>
    </svg>
  );
}
