import { useState } from 'react';
import { OptionCard } from './OptionCard';
import { InfoPanel } from './InfoPanel';

function getOptionState(option, selectedOptionId, isAnswered) {
  if (!isAnswered) return 'idle';
  if (option.id === selectedOptionId) {
    return option.isCorrect ? 'correct' : 'incorrect';
  }
  return 'disabled';
}

const TYPE_LABELS = {
  multiple_choice: 'Multiple Choice',
  true_false: 'True / False',
  odd_one_out: 'Odd One Out',
};

export function QuestionCard({ question, selectedOptionId, isAnswered, onSelect }) {
  const [deepDiveOpen, setDeepDiveOpen] = useState(false);
  const selectedOption = question.options.find(o => o.id === selectedOptionId);
  const typeLabel = TYPE_LABELS[question.type] ?? question.type;

  return (
    <div className="question-card">
      <div className="question-card-header">
        <div className="question-type-badge">{typeLabel}</div>
        <button
          className={`btn-deepdive ${deepDiveOpen ? 'btn-deepdive--active' : ''}`}
          onClick={() => setDeepDiveOpen(v => !v)}
          title="Show all explanations"
          aria-label="Show all explanations"
        >?</button>
      </div>

      <h2 className="question-text">{question.question}</h2>

      <div className="options-list">
        {question.options.map(option => (
          <OptionCard
            key={option.id}
            option={option}
            state={getOptionState(option, selectedOptionId, isAnswered)}
            onClick={() => onSelect(option.id)}
          />
        ))}
      </div>

      {isAnswered && (
        <InfoPanel explanation={selectedOption?.explanation} />
      )}

      {deepDiveOpen && (
        <div className="deepdive-panel">
          <div className="deepdive-header">All explanations</div>
          {question.options.map(opt => (
            <div
              key={opt.id}
              className={`deepdive-item ${opt.isCorrect ? 'deepdive-item--correct' : 'deepdive-item--wrong'}`}
            >
              <div className="deepdive-item-top">
                <span className="deepdive-letter">{opt.id}</span>
                <span className="deepdive-option-text">{opt.text}</span>
                <span className="deepdive-mark">{opt.isCorrect ? '✓' : '✗'}</span>
              </div>
              <p className="deepdive-explanation">{opt.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
