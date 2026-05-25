import { venue } from '../data/wedding';
import SectionDecor from './SectionDecor';
import SectionDivider from './SectionDivider';
import useReveal from '../hooks/useReveal';
import './Venue.css';

// Where We Celebrate — eyebrow, script title, single-line address,
// embedded map, gold "Get Directions" pill button below.
export default function Venue() {
  const ref = useReveal();
  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    venue.embedQuery
  )}&output=embed`;

  return (
    <section ref={ref} className="section section--cream venue-section reveal" id="venue">
      <SectionDecor variant="light" />
      <div className="container venue-inner">
        <p className="venue-eyebrow">VENUE</p>
        <h2 className="section-title">Where We Celebrate</h2>
        <SectionDivider />

        <p className="venue-address">
          {venue.name} · {venue.address}
        </p>

        <div className="venue-map">
          <iframe
            title="Venue map"
            src={embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <a
          className="venue-directions"
          href={venue.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="venue-directions-icon" aria-hidden>➤</span>
          Get Directions
        </a>
      </div>
    </section>
  );
}
