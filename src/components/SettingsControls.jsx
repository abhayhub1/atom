import { useSettings } from '../context/SettingsContext';

/**
 * Interactive preference toggles for Temperature Unit (°C/°F) and Theme (Light/Dark).
 * Both values persist automatically to localStorage via SettingsContext.
 */
export function SettingsControls({ compact = false }) {
  const { unit, toggleUnit, theme, toggleTheme } = useSettings();

  return (
    <div className={`settings-controls ${compact ? 'settings-controls--compact' : ''}`}>
      <button
        type="button"
        className="toggle-pill"
        onClick={toggleUnit}
        aria-label={`Switch temperature unit to ${unit === 'C' ? 'Fahrenheit' : 'Celsius'}`}
        aria-pressed={unit === 'F'}
      >
        <span className="toggle-pill__label">Unit</span>
        <span className="toggle-pill__value">°{unit}</span>
      </button>

      <button
        type="button"
        className="toggle-pill"
        onClick={toggleTheme}
        aria-label={`Switch theme to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        aria-pressed={theme === 'dark'}
      >
        <span className="toggle-pill__label">Theme</span>
        <span className="toggle-pill__value">{theme === 'dark' ? 'Dark' : 'Light'}</span>
      </button>
    </div>
  );
}
