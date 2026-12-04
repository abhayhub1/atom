/**
 * Pure temperature conversion and formatting helpers.
 */
export function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

export function convertTemperature(celsius, unit) {
  if (typeof celsius !== 'number' || Number.isNaN(celsius)) {
    return null;
  }
  return unit === 'F' ? celsiusToFahrenheit(celsius) : celsius;
}

export function formatTemperature(celsius, unit) {
  const converted = convertTemperature(celsius, unit);
  if (converted === null) return '--';
  return `${Math.round(converted)}°${unit}`;
}
