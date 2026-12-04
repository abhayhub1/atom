/**
 * Curated list of global cities with geographic coordinates for live API lookups.
 */
export const GLOBAL_CITIES = [
  {
    id: 'kathmandu',
    name: 'Kathmandu',
    country: 'Nepal',
    region: 'Asia',
    latitude: 27.7172,
    longitude: 85.324,
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    region: 'Europe',
    latitude: 51.5074,
    longitude: -0.1278,
  },
  {
    id: 'new-york',
    name: 'New York',
    country: 'United States',
    region: 'North America',
    latitude: 40.7128,
    longitude: -74.006,
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    region: 'Asia',
    latitude: 35.6762,
    longitude: 139.6503,
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    region: 'Oceania',
    latitude: -33.8688,
    longitude: 151.2093,
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    region: 'Europe',
    latitude: 48.8566,
    longitude: 2.3522,
  },
  {
    id: 'cairo',
    name: 'Cairo',
    country: 'Egypt',
    region: 'Africa',
    latitude: 30.0444,
    longitude: 31.2357,
  },
  {
    id: 'sao-paulo',
    name: 'São Paulo',
    country: 'Brazil',
    region: 'South America',
    latitude: -23.5505,
    longitude: -46.6333,
  },
  {
    id: 'reykjavik',
    name: 'Reykjavik',
    country: 'Iceland',
    region: 'Europe',
    latitude: 64.1466,
    longitude: -21.9426,
  },
];

export const DEFAULT_CITY_ID = GLOBAL_CITIES[0].id;

export function getCityById(cityId) {
  return GLOBAL_CITIES.find((city) => city.id === cityId) ?? GLOBAL_CITIES[0];
}
