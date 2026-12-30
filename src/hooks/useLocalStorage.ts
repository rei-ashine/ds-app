import { useState, useEffect, useCallback } from 'react';
import { AnsweredQuestion } from '../types';
import { 
  loadAnsweredQuestions, 
  saveAnsweredQuestions, 
  loadTheme, 
  saveTheme,
  cleanupAnsweredQuestions 
} from '../utils/localStorage';

export function useAnsweredQuestions() {
  // localStorage は同期的に読めるため、初期化時に読み込む（Effect内でのsetStateを避ける）
  const [answeredQuestions, setAnsweredQuestions] = useState<AnsweredQuestion[]>(() => loadAnsweredQuestions());

  useEffect(() => {
    if (answeredQuestions.length > 0) {
      const timer = setTimeout(() => {
        const cleanedQuestions = cleanupAnsweredQuestions(answeredQuestions);
        saveAnsweredQuestions(cleanedQuestions);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [answeredQuestions]);

  const addAnsweredQuestion = useCallback((answer: AnsweredQuestion) => {
    setAnsweredQuestions(prev => [...prev, answer]);
  }, []);

  return { answeredQuestions, addAnsweredQuestion };
}

// ブラウザの UI（アドレスバーなど）に使われる色。ページの背景（Tailwind の gray-50 / gray-900）に合わせる
export const THEME_COLORS = { light: '#f9fafb', dark: '#101828' };

export function useTheme() {
  const [isDarkMode, setIsDarkMode] = useState(() => loadTheme() === 'dark');

  useEffect(() => {
    saveTheme(isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', isDarkMode ? THEME_COLORS.dark : THEME_COLORS.light);
  }, [isDarkMode]);

  const toggleDarkMode = useCallback(() => setIsDarkMode(prev => !prev), []);
  return { isDarkMode, toggleDarkMode };
}