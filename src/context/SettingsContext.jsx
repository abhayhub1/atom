import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const SettingsContext = createContext(null);

export const STORAGE_KEYS = {
  UNIT: 'skypulse_temperature_unit',
  THEME: 'skypulse_theme',
};

function getInitialTheme() {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

/**
 * Provides persistent user preferences (Temperature Unit and Color Theme)
 * synchronized with localStorage and the document root dataset.
 */
export function SettingsProvider({ children }) {
  const [unit, setUnit] = useLocalStorage(STORAGE_KEYS.UNIT, 'C');
  const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.THEME, getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleUnit = useCallback(() => {
    setUnit((prev) => (prev === 'C' ? 'F' : 'C'));
  }, [setUnit]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [setTheme]);

  const value = useMemo(
    () => ({
      unit,
      setUnit,
      toggleUnit,
      theme,
      setTheme,
      toggleTheme,
    }),
    [unit, setUnit, toggleUnit, theme, setTheme, toggleTheme]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
