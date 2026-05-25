// Four corner emoji decorations (top-left, top-right, bottom-left,
// bottom-right) at 20% opacity. Matches the reference's per-section
// decoration pattern exactly.
export default function SectionDecor() {
  return (
    <div className="section-decor" aria-hidden>
      <span className="deco-tl">🌿</span>
      <span className="deco-tr">🌸</span>
      <span className="deco-bl">🌼</span>
      <span className="deco-br">🌿</span>
    </div>
  );
}
