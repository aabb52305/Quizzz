import { useEffect } from 'react';
import { useQuiz } from './hooks/useQuiz';
import { QuizScreen } from './components/QuizScreen';
import { ResultsScreen } from './components/ResultsScreen';
import './App.css';

// Pastel hues that avoid purple/violet range (250–310°)
const BG_HUES = [195, 160, 340, 25, 210, 50, 175, 350, 220, 140, 355, 40];

export default function App() {
  const quiz = useQuiz();

  useEffect(() => {
    const hue = quiz.phase === 'quiz'
      ? BG_HUES[quiz.currentIndex % BG_HUES.length]
      : 195;
    document.documentElement.style.setProperty('--bg-hue', String(hue));
  }, [quiz.currentIndex, quiz.phase]);

  if (quiz.phase === 'loading') {
    return (
      <div className="app">
        <div className="loading">
          <span className="loading-dot" />
          <span className="loading-dot" />
          <span className="loading-dot" />
        </div>
      </div>
    );
  }

  if (quiz.phase === 'results') {
    return (
      <div className="app app--results">
        <ResultsScreen
          questions={quiz.realQuestionsInSession}
          correctCount={quiz.correctCount}
          mistakes={quiz.mistakes}
          answers={quiz.answers}
          onRestart={quiz.restart}
        />
      </div>
    );
  }

  return (
    <div className="app">
      <QuizScreen
        questions={quiz.questions}
        currentIndex={quiz.currentIndex}
        currentQuestion={quiz.currentQuestion}
        selectedOptionId={quiz.selectedOptionId}
        isAnswered={quiz.isAnswered}
        isLastQuestion={quiz.isLastQuestion}
        canGoPrev={quiz.canGoPrev}
        transitioning={quiz.transitioning}
        onSelect={quiz.selectAnswer}
        onNext={quiz.next}
        onPrev={quiz.prev}
      />
    </div>
  );
}
