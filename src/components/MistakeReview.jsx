import { useState } from 'react';

function MistakeDetail({ question, chosenId }) {
  const chosenOption = question.options.find(o => o.id === chosenId);
  const correctOption = question.options.find(o => o.isCorrect);

  return (
    <div className="mistake-detail">
      <p className="mistake-question-text">{question.question}</p>
      <div className="mistake-answers">
        <div className="mistake-row mistake-row--wrong">
          <span className="mistake-row-label">Your answer</span>
          <span className="mistake-row-value">{chosenOption?.text}</span>
        </div>
        <div className="mistake-row mistake-row--correct">
          <span className="mistake-row-label">Correct answer</span>
          <span className="mistake-row-value">{correctOption?.text}</span>
        </div>
      </div>
      <div className="info-panel">
        <span className="info-label">Info</span>
        <p className="info-text">{correctOption?.explanation}</p>
      </div>
    </div>
  );
}

export function MistakeReview({ mistakes, answers }) {
  const [openId, setOpenId] = useState(null);

  if (mistakes.length === 0) return null;

  return (
    <div className="mistake-review">
      <h3 className="mistake-review-title">Review Mistakes</h3>
      <div className="mistake-list">
        {mistakes.map((q, i) => {
          const isOpen = openId === q.id;
          return (
            <div key={q.id} className="mistake-item">
              <button
                className={`mistake-toggle ${isOpen ? 'mistake-toggle--open' : ''}`}
                onClick={() => setOpenId(isOpen ? null : q.id)}
              >
                <span className="mistake-num">{i + 1}</span>
                <span className="mistake-summary">{q.question}</span>
                <span className="mistake-chevron">{isOpen ? '▲' : '▼'}</span>
              </button>
              {isOpen && (
                <MistakeDetail question={q} chosenId={answers[q.id]} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
