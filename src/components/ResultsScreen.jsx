import { MistakeReview } from './MistakeReview';

export function ResultsScreen({ questions, correctCount, mistakes, answers, onRestart }) {
  const total = questions.length;
  const incorrectCount = total - correctCount;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const grade =
    pct >= 90 ? 'Excellent' :
    pct >= 70 ? 'Good' :
    pct >= 50 ? 'Keep Practising' :
    'Try Again';

  return (
    <div className="results-screen">
      <div className="results-card">
        <div className="results-grade">{grade}</div>
        <div className="results-score">{correctCount} / {total}</div>
        <div className="results-pct">{pct}%</div>

        <div className="results-breakdown">
          <div className="results-stat results-stat--correct">
            <span className="results-stat-num">{correctCount}</span>
            <span className="results-stat-label">Correct</span>
          </div>
          <div className="results-divider" />
          <div className="results-stat results-stat--incorrect">
            <span className="results-stat-num">{incorrectCount}</span>
            <span className="results-stat-label">Incorrect</span>
          </div>
        </div>

        <button className="btn-restart" onClick={onRestart}>
          Restart Quiz
        </button>
      </div>

      <MistakeReview mistakes={mistakes} answers={answers} />
    </div>
  );
}
