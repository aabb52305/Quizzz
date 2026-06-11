import { useEffect, useState } from 'react';
import { ProgressBar } from './ProgressBar';
import { QuestionCard } from './QuestionCard';

export function QuizScreen({
  questions,
  currentIndex,
  currentQuestion,
  selectedOptionId,
  isAnswered,
  isLastQuestion,
  canGoPrev,
  transitioning,
  onSelect,
  onNext,
  onPrev,
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 40);
    return () => clearTimeout(t);
  }, [currentQuestion?.id]);

  if (!currentQuestion) return null;

  const wrapClass = `question-wrap${visible && !transitioning ? ' question-wrap--visible' : ''}`;

  return (
    <div className="quiz-screen">
      <ProgressBar current={currentIndex + 1} total={questions.length} />

      <div className={wrapClass}>
        <QuestionCard
          key={currentQuestion.id}
          question={currentQuestion}
          selectedOptionId={selectedOptionId}
          isAnswered={isAnswered}
          onSelect={onSelect}
        />
      </div>

      <div className={`nav-row${visible && !transitioning ? ' nav-row--visible' : ''}`}>
        <div className="nav-row-left">
          {canGoPrev && (
            <button className="btn-prev" onClick={onPrev}>
              ← Previous
            </button>
          )}
        </div>
        <div className="nav-row-right">
          {isAnswered && (
            isLastQuestion ? (
              <button className="btn-end" onClick={onNext}>
                END THE QUIZ
              </button>
            ) : (
              <button className="btn-next" onClick={onNext}>
                Next Question →
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
