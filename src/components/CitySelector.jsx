import { GLOBAL_CITIES } from '../data/cities';

/**
 * Controlled city selector dropdown listing global cities.
 */
export function CitySelector({ selectedCityId, onChange, disabled = false }) {
  return (
    <div className="city-selector">
      <label htmlFor="city-select" className="city-selector__label">
        Select Global City
      </label>
      <div className="city-selector__control">
        <select
          id="city-select"
          name="city"
          className="city-selector__select"
          value={selectedCityId}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        >
          {GLOBAL_CITIES.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}, {city.country}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
