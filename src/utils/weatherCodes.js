/**
 * Maps WMO weather interpretation codes (Open-Meteo) to readable conditions and categories.
 */
const WMO_WEATHER_MAP = {
  0: { label: 'Clear Sky', category: 'clear' },
  1: { label: 'Mainly Clear', category: 'clear' },
  2: { label: 'Partly Cloudy', category: 'cloudy' },
  3: { label: 'Overcast', category: 'cloudy' },
  45: { label: 'Foggy', category: 'fog' },
  48: { label: 'Depositing Rime Fog', category: 'fog' },
  51: { label: 'Light Drizzle', category: 'rain' },
  53: { label: 'Moderate Drizzle', category: 'rain' },
  55: { label: 'Dense Drizzle', category: 'rain' },
  56: { label: 'Light Freezing Drizzle', category: 'rain' },
  57: { label: 'Dense Freezing Drizzle', category: 'rain' },
  61: { label: 'Slight Rain', category: 'rain' },
  63: { label: 'Moderate Rain', category: 'rain' },
  65: { label: 'Heavy Rain', category: 'rain' },
  66: { label: 'Light Freezing Rain', category: 'rain' },
  67: { label: 'Heavy Freezing Rain', category: 'rain' },
  71: { label: 'Slight Snowfall', category: 'snow' },
  73: { label: 'Moderate Snowfall', category: 'snow' },
  75: { label: 'Heavy Snowfall', category: 'snow' },
  77: { label: 'Snow Grains', category: 'snow' },
  80: { label: 'Slight Rain Showers', category: 'rain' },
  81: { label: 'Moderate Rain Showers', category: 'rain' },
  82: { label: 'Violent Rain Showers', category: 'rain' },
  85: { label: 'Slight Snow Showers', category: 'snow' },
  86: { label: 'Heavy Snow Showers', category: 'snow' },
  95: { label: 'Thunderstorm', category: 'storm' },
  96: { label: 'Thunderstorm with Hail', category: 'storm' },
  99: { label: 'Severe Thunderstorm with Hail', category: 'storm' },
};

export function describeWmoCode(code) {
  return WMO_WEATHER_MAP[code] ?? { label: 'Variable Conditions', category: 'cloudy' };
}

export function categorizeOwmCondition(main = '') {
  const normalized = main.toLowerCase();
  if (normalized.includes('clear')) return 'clear';
  if (normalized.includes('thunder')) return 'storm';
  if (normalized.includes('snow')) return 'snow';
  if (normalized.includes('rain') || normalized.includes('drizzle')) return 'rain';
  if (normalized.includes('mist') || normalized.includes('fog') || normalized.includes('haze')) return 'fog';
  return 'cloudy';
}
