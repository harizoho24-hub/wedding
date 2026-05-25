import { useState } from 'react';
import { couple, wedding, venue, rsvpEndpoint } from '../data/wedding';
import useReveal from '../hooks/useReveal';
import './RSVP.css';

// RSVP form. If `rsvpEndpoint` is set in src/data/wedding.js,
// the form POSTs there (Formspree-style). Otherwise it just shows
// the success state without sending anywhere — useful for demos.
export default function RSVP() {
  const ref = useReveal();
  const [guests, setGuests] = useState(1);
  const [attending, setAttending] = useState(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});

  const incGuests = () => setGuests((g) => Math.min(10, g + 1));
  const decGuests = () => setGuests((g) => Math.max(1, g - 1));

  const burstConfetti = () => {
    const colors = ['#9B1C3A', '#B8860B', '#C45E0A', '#D4A017', '#6B7F5A', '#FAC775'];
    for (let i = 0; i < 40; i++) {
      const c = document.createElement('div');
      const angle = Math.random() * 360;
      const dist  = 60 + Math.random() * 140;
      const cx    = Math.cos((angle * Math.PI) / 180) * dist;
      const cy    = -(50 + Math.random() * 120);
      c.style.cssText = [
        'position:fixed',
        `width:${4 + Math.random() * 6}px`,
        `height:${4 + Math.random() * 6}px`,
        `border-radius:${Math.random() > 0.5 ? '50%' : '2px'}`,
        `background:${colors[Math.floor(Math.random() * colors.length)]}`,
        'left:50%', 'top:55%',
        'pointer-events:none', 'z-index:999',
        `animation:cfBurst .9s ease-in ${Math.random() * 0.3}s 1 forwards`,
      ].join(';');
      c.style.setProperty('--cx', `${cx}px`);
      c.style.setProperty('--cy', `${cy}px`);
      c.style.setProperty('--cr', `${Math.random() * 720 - 360}deg`);
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 1400);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = (fd.get('fname') || '').toString().trim();
    const errs = {};
    if (!name) errs.fname = true;
    if (!attending) errs.attend = true;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setSending(true);

    const payload = {
      name,
      phone:    (fd.get('phone')    || '').toString(),
      email:    (fd.get('email')    || '').toString(),
      attending,
      guests:   attending === 'yes' ? guests : 0,
      dietary:  (fd.get('dietary')  || '').toString(),
      blessings:(fd.get('message')  || '').toString(),
    };

    const finish = (ok = true) => {
      setSending(false);
      if (ok) {
        setDone(true);
        burstConfetti();
        window.scrollTo({
          top: document.getElementById('rsvp')?.offsetTop || 0,
          behavior: 'smooth',
        });
      }
    };

    // Without an endpoint, just simulate (demo mode).
    if (!rsvpEndpoint) {
      setTimeout(() => finish(true), 800);
      return;
    }

    try {
      const res = await fetch(rsvpEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      finish(res.ok);
      if (!res.ok) alert('Something went wrong — please try again.');
    } catch (err) {
      console.error(err);
      finish(false);
      alert('Could not send. Please check your connection.');
    }
  };

  return (
    <section ref={ref} className="section section--cream rsvp-section reveal" id="rsvp">
      <div className="page rsvp-page">
        <header className="rsvp-header">
          <p className="header-eyebrow">You are warmly invited</p>
          <div className="header-names">
            {couple.groom} <span className="amp">&amp;</span> {couple.bride}
          </div>
          <div className="header-divider">
            <div className="hdl" />
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
              <path d="M14 22C14 22 6 17 6 11C6 8 9 6 14 10C19 6 22 8 22 11C22 17 14 22 14 22Z" fill="#9B1C3A" opacity="0.85"/>
              <path d="M14 22C14 22 10 15 10 11C11.5 8.5 13 9.5 14 12C15 9.5 16.5 8.5 18 11C18 15 14 22 14 22Z" fill="#D4A017"/>
              <circle cx="14" cy="14" r="2.5" fill="#FAF5E9"/>
            </svg>
            <div className="hdl" />
          </div>
          <p className="header-sub">
            {wedding.displayDate} &nbsp;·&nbsp; {venue.name}, Courtallam
          </p>
        </header>

        <div className="rsvp-card">
          <CornerOrnaments />
          <PeacockWatermarks />

          {!done ? (
            <div id="formState">
              <div className="form-intro">
                <div className="form-intro-title">RSVP</div>
                <p className="form-intro-quote">
                  "Your presence would make our sacred day truly complete."
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="fname">Your Name</label>
                    <input
                      className="form-input"
                      id="fname"
                      name="fname"
                      type="text"
                      placeholder="Full name"
                      autoComplete="name"
                      style={errors.fname ? { borderColor: '#9B1C3A' } : undefined}
                      onChange={() => errors.fname && setErrors((e) => ({ ...e, fname: false }))}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone</label>
                    <input
                      className="form-input"
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    className="form-input"
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    autoComplete="email"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Will you be attending?</label>
                  <div
                    className="attendance-options"
                    style={
                      errors.attend
                        ? { outline: '2px solid #9B1C3A', outlineOffset: 4, borderRadius: 3 }
                        : undefined
                    }
                  >
                    <label className="attend-option">
                      <input
                        type="radio"
                        name="attend"
                        value="yes"
                        checked={attending === 'yes'}
                        onChange={() => { setAttending('yes'); setErrors((e) => ({ ...e, attend: false })); }}
                      />
                      <span className="attend-label">
                        <span className="attend-icon">🪔</span>
                        Joyfully Attending
                      </span>
                    </label>
                    <label className="attend-option">
                      <input
                        type="radio"
                        name="attend"
                        value="no"
                        checked={attending === 'no'}
                        onChange={() => { setAttending('no'); setErrors((e) => ({ ...e, attend: false })); }}
                      />
                      <span className="attend-label">
                        <span className="attend-icon">🙏</span>
                        Unable to Attend
                      </span>
                    </label>
                  </div>
                </div>

                {attending !== 'no' && (
                  <div className="form-group" id="guestGroup">
                    <label className="form-label">Number of Guests</label>
                    <div className="guest-counter">
                      <button type="button" className="counter-btn" onClick={decGuests} aria-label="Decrease guests">−</button>
                      <span className="counter-val">{guests}</span>
                      <button type="button" className="counter-btn" onClick={incGuests} aria-label="Increase guests">+</button>
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label" htmlFor="dietary">Dietary Preferences</label>
                  <select className="form-select" id="dietary" name="dietary" defaultValue="">
                    <option value="">— Please select —</option>
                    <option value="veg">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="nonveg">Non-vegetarian</option>
                    <option value="jain">Jain</option>
                    <option value="none">No preference</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Your Blessings</label>
                  <textarea
                    className="form-textarea"
                    id="message"
                    name="message"
                    placeholder="Share your heartfelt wishes for the couple…"
                  />
                </div>

                <button type="submit" className="form-submit" disabled={sending}>
                  {sending ? 'Sending…' : 'Send My Blessings'}
                </button>
              </form>
            </div>
          ) : (
            <div className="success-state">
              <span className="success-lamp">🪔</span>
              <div className="success-title">Thank You!</div>
              <p className="success-msg">
                Your blessings have been received with joy. We look forward to
                celebrating this sacred occasion with you.
              </p>
              <div className="success-divider" />
              <p className="success-detail">
                {couple.groom} &amp; {couple.bride} · {wedding.displayDate}
              </p>
            </div>
          )}
        </div>

        <div className="footer-note">
          <p>{venue.name}, {venue.address}</p>
          <p className="footer-date">{wedding.muhurthamTamil}</p>
        </div>
      </div>
    </section>
  );
}

function CornerOrnaments() {
  const path = (
    <>
      <path d="M3 3 Q28 3 28 28" stroke="#B8860B" strokeWidth="1" fill="none" />
      <path d="M3 3 Q3 28 28 28" stroke="#B8860B" strokeWidth="1" fill="none" />
      <path d="M12 3 L3 3 L3 12" stroke="#9B1C3A" strokeWidth="1.8" fill="none" />
      <circle cx="3" cy="3" r="2" fill="#B8860B" opacity="0.8" />
    </>
  );
  return (
    <>
      <svg className="cc cc-tl" viewBox="0 0 56 56" fill="none">{path}</svg>
      <svg className="cc cc-tr" viewBox="0 0 56 56" fill="none">{path}</svg>
      <svg className="cc cc-bl" viewBox="0 0 56 56" fill="none">{path}</svg>
      <svg className="cc cc-br" viewBox="0 0 56 56" fill="none">{path}</svg>
    </>
  );
}

function PeacockWatermarks() {
  const peacock = (
    <>
      <ellipse cx="130" cy="340" rx="18" ry="38" fill="#3B6D11"/>
      <ellipse cx="130" cy="300" rx="36" ry="52" fill="#1D9E75"/>
      <circle cx="130" cy="258" r="26" fill="#0F6E56"/>
      <circle cx="130" cy="252" r="14" fill="#97C459"/>
      <circle cx="130" cy="248" r="7"  fill="#1D9E75"/>
      <circle cx="130" cy="246" r="3"  fill="#FAC775"/>
      <path d="M130 300 Q90 260 60 200 Q50 180 70 170 Q90 160 100 190 Q110 220 130 260" fill="#639922" opacity="0.7"/>
      <path d="M130 300 Q170 260 200 200 Q210 180 190 170 Q170 160 160 190 Q150 220 130 260" fill="#639922" opacity="0.7"/>
      <path d="M130 290 Q80 240 40 160 Q30 130 55 120 Q75 115 85 150 Q100 190 130 250" fill="#3B6D11" opacity="0.6"/>
      <path d="M130 290 Q180 240 220 160 Q230 130 205 120 Q185 115 175 150 Q160 190 130 250" fill="#3B6D11" opacity="0.6"/>
      {[[65,155,148,146],[45,115,108,106],[195,155,148,146],[215,115,108,106],[130,80,73,71]].map(([x, y, y2, y3]) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx="10" ry="14" fill="#1D9E75" opacity="0.8"/>
          <circle cx={x} cy={y2} r="5" fill="#0F6E56" opacity="0.9"/>
          <circle cx={x} cy={y3} r="2.5" fill="#FAC775"/>
        </g>
      ))}
    </>
  );
  return (
    <>
      <svg className="peacock-bg" width="110" height="160" viewBox="0 0 260 380" fill="none">{peacock}</svg>
      <svg className="peacock-bg-l" width="110" height="160" viewBox="0 0 260 380" fill="none">{peacock}</svg>
    </>
  );
}
