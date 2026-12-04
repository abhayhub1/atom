import { useState } from 'react';
import { CitySelector } from '../components/CitySelector';
import { SettingsControls } from '../components/SettingsControls';
import { WeatherCard } from '../components/WeatherCard';
import { DEFAULT_CITY_ID, GLOBAL_CITIES } from '../data/cities';
import { useWeather } from '../hooks/useWeather';

/**
 * Primary weather dashboard (/).
 * Immediately fetches weather for the default city on mount via useWeather's useEffect,
 * and re-fetches automatically whenever the controlled city selection changes.
 */
export function HomePage() {
  const [selectedCityId, setSelectedCityId] = useState(DEFAULT_CITY_ID);
  const { weather, loading, error, refetch } = useWeather(selectedCityId);

  return (
    <div className="page page--home">
      <section className="hero-banner">
        <div className="hero-banner__copy">
          <p className="eyebrow">Weather almanac · Live station telemetry</p>
          <h1>Global Weather Dashboard</h1>
          <p className="lead">
            Live temperature, humidity, and sky conditions across nine international stations with
            persistent unit and theme settings.
          </p>
        </div>
      </section>

      <div className="dashboard-split">
        <WeatherCard weather={weather} loading={loading} error={error} onRetry={refetch} />

        <aside className="station-rail" aria-label="Station controls and directory">
          <div className="dashboard-controls">
            <CitySelector
              selectedCityId={selectedCityId}
              onChange={setSelectedCityId}
              disabled={false}
            />
            <div className="dashboard-controls__prefs">
              <span className="dashboard-controls__label">Preferences</span>
              <SettingsControls />
            </div>
          </div>

          <section className="quick-cities" aria-label="Quick city shortcuts">
            <h2 className="section-heading">Featured Global Stations</h2>
            <div className="quick-cities__grid">
              {GLOBAL_CITIES.map((city) => {
                const isActive = city.id === selectedCityId;
                return (
                  <button
                    key={city.id}
                    type="button"
                    className={`city-chip ${isActive ? 'city-chip--active' : ''}`}
                    onClick={() => setSelectedCityId(city.id)}
                    aria-pressed={isActive}
                  >
                    <span className="city-chip__name">{city.name}</span>
                    <span className="city-chip__country">{city.country}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
