import { familyCard } from '../data/wedding';
import SectionDecor from './SectionDecor';
import SectionDivider from './SectionDivider';
import useReveal from '../hooks/useReveal';
import './Families.css';

// "WITH LOVE / The Families" script title, followed by a soft sage
// card listing the inviting parents.
export default function Families() {
  const ref = useReveal();
  return (
    <section ref={ref} className="section section--sage families-section reveal" id="families">
      <SectionDecor variant="scatter" />
      <div className="container">
        <p className="families-eyebrow">WITH LOVE</p>
        <h2 className="section-title">The Families</h2>
        <SectionDivider />

        <div className="family-card">
          <p className="family-card-eyebrow">{familyCard.eyebrow}</p>
          <SectionDivider size="sm" />
          <div className="family-card-parents">
            {familyCard.parentsList.map((name, i) => (
              <p key={i} className="family-parent-line">{name}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
