import { couple } from '../data/wedding';
import SectionDecor from './SectionDecor';
import SectionDivider from './SectionDivider';
import useReveal from '../hooks/useReveal';
import './Tagline.css';

// "Awaiting Your Noble Presence" — big script title with a one-line
// tagline. Sits between the Schedule and the Family card sections.
export default function Tagline() {
  const ref = useReveal();
  return (
    <section ref={ref} className="section section--cream tagline-section reveal">
      <SectionDecor variant="scatter" />
      <div className="container tagline-inner">
        <h2 className="tagline-title">Awaiting Your Noble Presence</h2>
        <SectionDivider />
        <p className="tagline-line">{couple.tagline}</p>
      </div>
    </section>
  );
}
