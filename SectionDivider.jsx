// Line + flower + line divider used under every section title.
// Matches reference: gold-soft lines either side of a single bloom.
export default function SectionDivider({ size = 'md' }) {
  return (
    <div className={`section-divider section-divider--${size}`} aria-hidden>
      <span className="sd-line" />
      <span className="sd-bloom">❀</span>
      <span className="sd-line" />
    </div>
  );
}
