import { useState, useEffect } from 'react';
import { getTheme, setTheme as saveTheme, applyTheme } from '../utils/storage';

export function useTheme() {
  const [theme, setThemeState] = useState<'light' | 'dark' | 'system'>(getTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setTheme = (t: 'light' | 'dark' | 'system') => {
    setThemeState(t);
    saveTheme(t);
  };

  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  return { theme, setTheme, isDark };
}
