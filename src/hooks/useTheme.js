import { useEffect, useState } from 'react';

// Light default, persisted to localStorage — mirrors the original theme toggle.
export function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('tcc-theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tcc-theme', theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return { theme, toggle };
}
