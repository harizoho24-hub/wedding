import useReveal from '../hooks/useReveal';

// Thin wrapper that fades the section in on scroll.
// Use `tone` to pick the alternating background:
//   'gradient' | 'cream' | 'sage'
export default function Section({ id, tone = 'cream', children, className = '' }) {
  const ref = useReveal();
  const toneClass =
    tone === 'gradient' ? 'section--gradient'
    : tone === 'sage' ? 'section--sage'
    : 'section--cream';
  return (
    <section
      id={id}
      ref={ref}
      className={`section ${toneClass} reveal ${className}`}
    >
      {children}
    </section>
  );
}
