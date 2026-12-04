import { categorizeOwmCondition, describeWmoCode } from '../utils/weatherCodes';

const OPEN_METEO_BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function toTitleCase(text) {
  return text
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Fetches live weather metrics from Open-Meteo (zero-config, no API key required).
 */
async function fetchFromOpenMeteo(city, signal) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure,is_day',
    daily: 'temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: '1',
  });

  const response = await fetch(`${OPEN_METEO_BASE_URL}?${params.toString()}`, { signal });

  if (!response.ok) {
    throw new Error(`Weather API responded with status ${response.status}`);
  }

  const data = await response.json();
  const current = data.current;
  if (!current) {
    throw new Error('Incomplete weather payload received from Open-Meteo.');
  }

  const { label, category } = describeWmoCode(current.weather_code);

  return {
    cityId: city.id,
    cityName: city.name,
    country: city.country,
    region: city.region,
    temperatureC: current.temperature_2m,
    feelsLikeC: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    condition: label,
    conditionCategory: category,
    windSpeedKmh: current.wind_speed_10m,
    pressureHpa: Math.round(current.surface_pressure),
    highC: data.daily?.temperature_2m_max?.[0] ?? null,
    lowC: data.daily?.temperature_2m_min?.[0] ?? null,
    isDay: current.is_day === 1,
    updatedAt: current.time || new Date().toISOString(),
    provider: 'Open-Meteo REST API',
  };
}

/**
 * Optional OpenWeatherMap adapter used automatically when VITE_OPENWEATHER_API_KEY is defined.
 */
async function fetchFromOpenWeatherMap(city, apiKey, signal) {
  const params = new URLSearchParams({
    lat: String(city.latitude),
    lon: String(city.longitude),
    units: 'metric',
    appid: apiKey,
  });

  const response = await fetch(`${OPENWEATHER_BASE_URL}?${params.toString()}`, { signal });

  if (!response.ok) {
    throw new Error(`OpenWeatherMap API responded with status ${response.status}`);
  }

  const data = await response.json();
  const primaryCondition = data.weather?.[0];

  return {
    cityId: city.id,
    cityName: city.name,
    country: city.country,
    region: city.region,
    temperatureC: data.main?.temp,
    feelsLikeC: data.main?.feels_like,
    humidity: data.main?.humidity,
    condition: primaryCondition?.description
      ? toTitleCase(primaryCondition.description)
      : 'Clear Sky',
    conditionCategory: categorizeOwmCondition(primaryCondition?.main),
    windSpeedKmh: typeof data.wind?.speed === 'number' ? Math.round(data.wind.speed * 3.6) : 0,
    pressureHpa: data.main?.pressure ?? null,
    highC: data.main?.temp_max ?? null,
    lowC: data.main?.temp_min ?? null,
    isDay: true,
    updatedAt: new Date().toISOString(),
    provider: 'OpenWeatherMap REST API',
  };
}

/**
 * Fetches normalized live weather data for a given city object.
 */
export async function fetchCityWeather(city, { signal } = {}) {
  const openWeatherKey = import.meta.env.VITE_OPENWEATHER_API_KEY?.trim();

  if (openWeatherKey) {
    return fetchFromOpenWeatherMap(city, openWeatherKey, signal);
  }

  return fetchFromOpenMeteo(city, signal);
}
