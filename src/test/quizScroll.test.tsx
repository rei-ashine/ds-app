import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DSExamStudyApp from '../ds-exam-study-app';

vi.mock('../components/DotField', () => ({ DotField: () => null }));
vi.mock('../questions', () => ({
  questions: [{
    id: 1,
    category: 'ビジネス力',
    difficulty: '基礎',
    question: '問題文',
    options: ['選択肢A', '選択肢B', '選択肢C', '選択肢D'],
    correct: 0,
    explanation: '解説文',
  }],
}));

describe('scroll position in the quiz', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/ds-app/');
    vi.mocked(window.scrollTo).mockClear();
  });

  it('opens the result screen and the next quiz at the top, but does not move while answering', () => {
    render(<DSExamStudyApp />);
    fireEvent.click(screen.getByText('選択肢A'));
    fireEvent.click(screen.getByRole('button', { name: /解答する/ }));
    expect(window.scrollTo).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /結果を見る/ }));
    expect(window.scrollTo).toHaveBeenCalledTimes(1);
    expect(window.scrollTo).toHaveBeenLastCalledWith(0, 0);

    fireEvent.click(screen.getByRole('button', { name: /もう一度学習する/ }));
    expect(screen.getByText('問題文')).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledTimes(2);
  });
});
