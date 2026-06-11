export function OptionCard({ option, state, onClick }) {
  // state: 'idle' | 'correct' | 'incorrect' | 'disabled'
  return (
    <button
      className={`option-card option-card--${state}`}
      onClick={onClick}
      disabled={state !== 'idle'}
    >
      <span className="option-letter">{option.id}</span>
      <span className="option-text">{option.text}</span>
    </button>
  );
}
