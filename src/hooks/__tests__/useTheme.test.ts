import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTheme, THEME_COLORS } from '../useLocalStorage';

const themeColor = () => document.querySelector('meta[name="theme-color"]')?.getAttribute('content');

describe('useTheme', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="theme-color" content="" />';
  });

  afterEach(() => {
    document.head.innerHTML = '';
    document.documentElement.classList.remove('dark');
    vi.mocked(localStorage.getItem).mockReset();
  });

  it('switches the dark class and theme-color together', () => {
    const { result } = renderHook(() => useTheme());

    expect(document.documentElement).not.toHaveClass('dark');
    expect(themeColor()).toBe(THEME_COLORS.light);

    act(() => result.current.toggleDarkMode());

    expect(document.documentElement).toHaveClass('dark');
    expect(themeColor()).toBe(THEME_COLORS.dark);

    act(() => result.current.toggleDarkMode());

    expect(document.documentElement).not.toHaveClass('dark');
    expect(themeColor()).toBe(THEME_COLORS.light);
  });

  it('applies the saved dark theme on the first render', () => {
    vi.mocked(localStorage.getItem).mockReturnValue('dark');

    renderHook(() => useTheme());

    expect(document.documentElement).toHaveClass('dark');
    expect(themeColor()).toBe(THEME_COLORS.dark);
  });

  it('works without a theme-color meta element', () => {
    document.head.innerHTML = '';

    expect(() => renderHook(() => useTheme())).not.toThrow();
  });
});
