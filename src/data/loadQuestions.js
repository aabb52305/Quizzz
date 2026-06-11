// Single entry point for quiz data.
// To swap data sources, only this file needs to change.
export async function loadQuestions() {
  const res = await fetch('/data/quiz_master.json');
  if (!res.ok) throw new Error(`Failed to load quiz data: ${res.status}`);
  const data = await res.json();
  // Support both a bare array and { questions: [...] }
  return Array.isArray(data) ? data : data.questions;
}
