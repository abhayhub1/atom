import { useCallback, useEffect, useState } from 'react';
import { getCityById } from '../data/cities';
import { fetchCityWeather } from '../services/weatherApi';

/**
 * Fetches live weather data on initial mount and whenever selectedCityId changes.
 * Uses AbortController cleanup to avoid stale responses and prevent render loops.
 */
export function useWeather(selectedCityId) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshTick, setRefreshTick] = useState(0);

  const refetch = useCallback(() => {
    setRefreshTick((tick) => tick + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const city = getCityById(selectedCityId);

    async function loadWeather() {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchCityWeather(city, { signal: controller.signal });
        if (!controller.signal.aborted) {
          setWeather(result);
        }
      } catch (err) {
        if (err.name === 'AbortError' || controller.signal.aborted) {
          return;
        }
        setError(err.message || 'Unable to load live weather data.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => {
      controller.abort();
    };
  }, [selectedCityId, refreshTick]);

  return { weather, loading, error, refetch };
}
