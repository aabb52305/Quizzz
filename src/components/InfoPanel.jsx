export function InfoPanel({ explanation }) {
  if (!explanation) return null;
  return (
    <div className="info-panel">
      <span className="info-label">Info</span>
      <p className="info-text">{explanation}</p>
    </div>
  );
}
