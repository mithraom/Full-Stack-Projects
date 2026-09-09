import { createContext, useState, useMemo, useContext, useEffect } from 'react';

// React Context — used to demonstrate useContext.
// Carries the light/dark theme across the tree WITHOUT prop drilling,
// in contrast to profile data which is passed explicitly via props.
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  // useEffect: side effect that syncs the chosen theme onto the <html> element
  // every time `theme` changes (a "did update" style effect).
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  // useMemo: memoize the context value object so consumers don't
  // re-render unnecessarily when ThemeProvider re-renders for unrelated reasons.
  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// Custom hook wrapping useContext for cleaner consumption.
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}
