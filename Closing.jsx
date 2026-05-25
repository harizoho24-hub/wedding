import { couple, wedding, hashTag } from '../data/wedding';
import useReveal from '../hooks/useReveal';
import './Closing.css';

// Dark-brown footer block with WITH LOVE eyebrow, script names,
// the date and the hashtag. Sits at the very bottom of the page.
export default function Closing() {
  const ref = useReveal();
  return (
    <footer ref={ref} className="closing reveal">
      <div className="container closing-inner">
        <p className="closing-eyebrow">WITH LOVE</p>

        <h2 className="closing-names">
          {couple.groom}
          <span className="closing-amp">&amp;</span>
          {couple.bride}
        </h2>

        <div className="closing-divider" aria-hidden>
          <span className="cd-line" />
          <span className="cd-bloom">💐</span>
          <span className="cd-line" />
        </div>

        <p className="closing-date">{wedding.displayDateLong}</p>
        <p className="closing-hashtag">{hashTag}</p>
      </div>
    </footer>
  );
}
