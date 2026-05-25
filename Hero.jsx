import { couple, parents, invocation, invitation, images } from '../data/wedding';
import Ganesha from './Ganesha';
import useReveal from '../hooks/useReveal';
import './Hero.css';

// Hero — full-bleed painted botanical background, centred content column
// on top. Structure mirrors the reference exactly:
//   Ganesh → Sanskrit invocation → invitation paragraph
//   → groom (script) + parents → "with" → bride (script) + parents.
// Page-wide drifting petals & the butterfly live in <App>, not here.
export default function Hero() {
  const ref = useReveal(0.05);

  return (
    <section ref={ref} className="hero reveal" id="top">
      <img className="hero-bg" src={images.heroIllustration} alt="" aria-hidden />
      {/* Soft gradient blend at top + bottom to merge into the cream sections */}
      <div className="hero-bg-fade" aria-hidden />

      <div className="hero-content">
        <div className="hero-ganesha">
          <Ganesha size={96} />
          <p className="hero-invocation">{invocation}</p>
        </div>

        <p className="hero-invite-paragraph">{invitation}</p>

        <h1 className="hero-name-h1">
          <span className="hero-name">{couple.groom}</span>
        </h1>
        <p className="hero-parents">
          S/o {parents.groom.father}
          <br />
          &amp; {parents.groom.mother}
        </p>

        <p className="hero-with">with</p>

        <h1 className="hero-name-h1">
          <span className="hero-name">{couple.bride}</span>
        </h1>
        <p className="hero-parents hero-parents--last">
          D/o {parents.bride.father}
          <br />
          &amp; {parents.bride.mother}
        </p>
      </div>
    </section>
  );
}
