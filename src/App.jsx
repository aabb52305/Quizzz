import { useQuiz } from './hooks/useQuiz';
import { QuizScreen } from './components/QuizScreen';
import { ResultsScreen } from './components/ResultsScreen';
import './App.css';

export default function App() {
  const quiz = useQuiz();

  if (quiz.phase === 'loading') {
    return (
      <div className="app">
        <div className="loading">Loading…</div>
      </div>
    );
  }

  if (quiz.phase === 'results') {
    return (
      <div className="app app--results">
        <ResultsScreen
          questions={quiz.questions}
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
