import { useState, useEffect, useCallback } from 'react';
import { loadQuestions } from '../data/loadQuestions';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function useQuiz() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { [questionId]: optionId }
  const [phase, setPhase] = useState('loading'); // loading | quiz | results
  const [transitioning, setTransitioning] = useState(false);

  const init = useCallback(async () => {
    setPhase('loading');
    const raw = await loadQuestions();
    setQuestions(shuffle(raw));
    setCurrentIndex(0);
    setAnswers({});
    setPhase('quiz');
  }, []);

  useEffect(() => { init(); }, [init]);

  const currentQuestion = questions[currentIndex] ?? null;
  const selectedOptionId = currentQuestion ? (answers[currentQuestion.id] ?? null) : null;
  const isAnswered = selectedOptionId !== null;
  const isLastQuestion = questions.length > 0 && currentIndex === questions.length - 1;
  const canGoPrev = currentIndex > 0;

  function selectAnswer(optionId) {
    if (isAnswered) return;
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionId }));
  }

  function navigate(targetIndex) {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(targetIndex);
      setTransitioning(false);
    }, 280);
  }

  function next() {
    if (!isAnswered || transitioning) return;
    if (isLastQuestion) {
      setTransitioning(true);
      setTimeout(() => {
        setPhase('results');
        setTransitioning(false);
      }, 280);
      return;
    }
    navigate(currentIndex + 1);
  }

  function prev() {
    if (!canGoPrev || transitioning) return;
    navigate(currentIndex - 1);
  }

  function restart() {
    init();
  }

  const mistakes = questions.filter(q => {
    const chosen = answers[q.id];
    if (!chosen) return false;
    const opt = q.options.find(o => o.id === chosen);
    return opt && !opt.isCorrect;
  });

  const correctCount = questions.filter(q => {
    const chosen = answers[q.id];
    if (!chosen) return false;
    const opt = q.options.find(o => o.id === chosen);
    return opt && opt.isCorrect;
  }).length;

  return {
    phase,
    questions,
    currentIndex,
    currentQuestion,
    selectedOptionId,
    isAnswered,
    isLastQuestion,
    canGoPrev,
    transitioning,
    answers,
    mistakes,
    correctCount,
    selectAnswer,
    next,
    prev,
    restart,
  };
}
