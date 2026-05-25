import { schedule } from '../data/wedding';
import SectionDecor from './SectionDecor';
import SectionDivider from './SectionDivider';
import useReveal from '../hooks/useReveal';
import './Schedule.css';

// Events Schedule — 2-column grid of cards. Each card has a painted
// scene as background with a transparent couple illustration on one
// column and a text panel on the other. Cards alternate which side
// the couple sits on (mirrors reference exactly).
export default function Schedule() {
  const ref = useReveal();
  return (
    <section ref={ref} className="section section--sage schedule reveal" id="schedule">
      <SectionDecor />
      <div className="container">
        <h2 className="section-title">Events Schedule</h2>
        <SectionDivider />

        <div className="schedule-grid">
          {schedule.map((ev, i) => (
            <EventCard key={ev.title} ev={ev} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function EventCard({ ev, index }) {
  // Alternate which side the couple illustration sits on
  const coupleLeft = index % 2 === 0;
  return (
    <article className="event-card">
      {ev.bg && (
        <img className="event-bg" src={ev.bg} alt="" aria-hidden loading="lazy" />
      )}
      <div className="event-overlay" aria-hidden />
      <div className={`event-grid ${coupleLeft ? 'is-couple-left' : 'is-couple-right'}`}>
        {ev.couple && (
          <div className="event-couple">
            <img src={ev.couple} alt="" loading="lazy" />
          </div>
        )}
        <div className="event-text">
          <h3 className="event-title">{ev.title}</h3>
          <p className="event-subtitle">{ev.subtitle}</p>
          <div className="event-divider" aria-hidden>
            <span className="ed-line" />
            <span className="ed-bloom">❀</span>
            <span className="ed-line" />
          </div>
          <div className="event-rows">
            <Row label="Date"  value={ev.date}  />
            <Row label="Time"  value={ev.time}  />
            <Row label="Venue" value={ev.venue} small />
          </div>
        </div>
      </div>
    </article>
  );
}

function Row({ label, value, small }) {
  return (
    <div className="event-row">
      <div className="event-row-label">{label}</div>
      <div className={`event-row-value ${small ? 'event-row-value--sm' : ''}`}>{value}</div>
    </div>
  );
}
