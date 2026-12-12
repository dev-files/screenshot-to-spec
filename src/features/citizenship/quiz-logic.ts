import type { Exam, Feedback, Result } from './types';
export function getFeedback(questionId: string, choice: string, source: Record<string, Feedback>): Feedback {
  const feedback = source[questionId.replace('-2', '')] ?? {};
  return { ...feedback, correct: choice === feedback.answer };
}
export function calculateResult(exam: Exam, answers: Record<string, string>, source: Record<string, Feedback>, locked: boolean): Result {
  const domains = new Map<string, { domain: string; total: number; correct: number }>();
  let score = 0;
  let answered = 0;
  for (const q of exam.questions) {
    const answer = answers[q.id];
    const correct = answer !== undefined && getFeedback(q.id, answer, source).correct === true;
    if (answer !== undefined) answered++;
    if (correct) score++;
    const domain = domains.get(q.domain) ?? { domain: q.domain, total: 0, correct: 0 };
    domain.total++;
    if (correct) domain.correct++;
    domains.set(q.domain, domain);
  }
  return { score, total: exam.total, answered, passed: exam.total > 0 && score / exam.total >= 0.75, domains: locked ? null : [...domains.values()], domainsLocked: locked };
}
export function formatTime(seconds: number): string { return `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`; }
