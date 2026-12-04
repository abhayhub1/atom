import { useSettings } from '../context/SettingsContext';
import { formatTemperature } from '../utils/temperature';
import { WeatherIcon } from './WeatherIcon';

/**
 * Displays live weather metrics, loading state, and error recovery UI.
 */
export function WeatherCard({ weather, loading, error, onRetry }) {
  const { unit } = useSettings();

  if (loading && !weather) {
    return (
      <section className="weather-card weather-card--loading" aria-busy="true" aria-live="polite">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--temp" />
        <div className="weather-metrics">
          <div className="skeleton skeleton--metric" />
          <div className="skeleton skeleton--metric" />
          <div className="skeleton skeleton--metric" />
          <div className="skeleton skeleton--metric" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="weather-card weather-card--error" role="alert">
        <h2>Unable to Fetch Live Weather</h2>
        <p className="weather-card__error-msg">{error}</p>
        <button type="button" className="btn btn--primary" onClick={onRetry}>
          Try Again
        </button>
      </section>
    );
  }

  if (!weather) {
    return null;
  }

  const formattedUpdated = new Date(weather.updatedAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <section
      className={`weather-card weather-card--${weather.conditionCategory}`}
      aria-live="polite"
      aria-busy={loading}
    >
      <div className="weather-card__header">
        <div>
          <span className="weather-card__region">
            <span className="station-dot" aria-hidden="true" />
            {weather.region}
          </span>
          <h2 className="weather-card__city">
            {weather.cityName}, <span className="weather-card__country">{weather.country}</span>
          </h2>
          <p className="weather-card__updated">
            {loading ? 'Refreshing station telemetry' : `Observed ${formattedUpdated} · ${weather.provider}`}
          </p>
        </div>

        <button
          type="button"
          className="btn btn--ghost"
          onClick={onRetry}
          disabled={loading}
          aria-label="Refresh weather data"
        >
          {loading ? 'Updating…' : 'Refresh'}
        </button>
      </div>

      <div className="weather-card__hero">
        <div className="weather-card__temp-group">
          <WeatherIcon category={weather.conditionCategory} className="weather-card__icon" />
          <div>
            <div className="weather-card__temp" data-testid="weather-temperature">
              {formatTemperature(weather.temperatureC, unit)}
            </div>
            <div className="weather-card__condition" data-testid="weather-condition">
              {weather.condition}
            </div>
          </div>
        </div>

        {weather.highC !== null && weather.lowC !== null && (
          <div className="weather-card__range">
            <span>High {formatTemperature(weather.highC, unit)}</span>
            <span aria-hidden="true">·</span>
            <span>Low {formatTemperature(weather.lowC, unit)}</span>
          </div>
        )}
      </div>

      <dl className="weather-metrics">
        <div className="metric-tile">
          <dt className="metric-tile__label">Humidity</dt>
          <dd className="metric-tile__value" data-testid="weather-humidity">
            {weather.humidity}%
          </dd>
        </div>

        <div className="metric-tile">
          <dt className="metric-tile__label">Feels Like</dt>
          <dd className="metric-tile__value">{formatTemperature(weather.feelsLikeC, unit)}</dd>
        </div>

        <div className="metric-tile">
          <dt className="metric-tile__label">Wind Speed</dt>
          <dd className="metric-tile__value">{Math.round(weather.windSpeedKmh)} km/h</dd>
        </div>

        <div className="metric-tile">
          <dt className="metric-tile__label">Pressure</dt>
          <dd className="metric-tile__value">
            {weather.pressureHpa !== null ? `${weather.pressureHpa} hPa` : '--'}
          </dd>
        </div>
      </dl>
    </section>
  );
}
