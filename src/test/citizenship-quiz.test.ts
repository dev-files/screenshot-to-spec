import { describe, expect, it } from 'vitest';
import { feedbacks, mockExam } from '../features/citizenship/mocks';
import { calculateResult, getFeedback, formatTime } from '../features/citizenship/quiz-logic';
describe('Citizenship quiz rules', () => {
  it('offers ten questions with immediate feedback in the free quiz', () => { const exam = mockExam('fr'); expect(exam.total).toBe(10); expect(exam.timeLimitSec).toBeNull(); expect(getFeedback('q1', 'Les peuples autochtones', feedbacks.fr).correct).toBe(true); expect(getFeedback('q1', 'Les Vikings', feedbacks.fr).correct).toBe(false); });
  it('requires 15 correct answers out of 20 to pass a mock exam', () => { const exam = mockExam('fr', 'mock'); const answers = Object.fromEntries(exam.questions.slice(0, 15).map(q => [q.id, feedbacks.fr[q.id.replace('-2', '')]?.answer ?? ''])); expect(calculateResult(exam, answers, feedbacks.fr, false)).toMatchObject({ score: 15, total: 20, passed: true }); delete answers[exam.questions[14]?.id ?? '']; expect(calculateResult(exam, answers, feedbacks.fr, false)).toMatchObject({ score: 14, passed: false }); });
  it('sets the mock exam time limit to 45 minutes', () => { expect(mockExam('en', 'mock').timeLimitSec).toBe(2700); expect(formatTime(2700)).toBe('45:00'); expect(formatTime(299)).toBe('04:59'); });
  it('hides domain results for Standard and includes them for Premium', () => { const exam = mockExam('fr'); expect(calculateResult(exam, {}, feedbacks.fr, true)).toMatchObject({ domains: null, domainsLocked: true }); expect(calculateResult(exam, {}, feedbacks.fr, false).domains).not.toBeNull(); });
});
