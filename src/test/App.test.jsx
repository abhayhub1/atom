import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppShell } from '../App';
import { STORAGE_KEYS } from '../context/SettingsContext';
import { GLOBAL_CITIES } from '../data/cities';

function createOpenMeteoResponse({ temp = 18.4, humidity = 62, weatherCode = 2 } = {}) {
  return {
    ok: true,
    json: async () => ({
      current: {
        temperature_2m: temp,
        relative_humidity_2m: humidity,
        apparent_temperature: temp - 1,
        weather_code: weatherCode,
        wind_speed_10m: 14.2,
        surface_pressure: 1015,
        is_day: 1,
        time: '2026-12-04T12:00',
      },
      daily: {
        temperature_2m_max: [temp + 3],
        temperature_2m_min: [temp - 4],
      },
    }),
  };
}

describe('Atmos Almanac App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    vi.restoreAllMocks();
  });

  it('fetches default city weather on mount and updates on controlled city select change', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(createOpenMeteoResponse({ temp: 16.2, humidity: 71, weatherCode: 2 }))
      .mockResolvedValueOnce(createOpenMeteoResponse({ temp: 24.8, humidity: 48, weatherCode: 0 }));

    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/']}>
        <AppShell />
      </MemoryRouter>
    );

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(await screen.findByTestId('weather-temperature')).toHaveTextContent('16°C');
    expect(screen.getByTestId('weather-humidity')).toHaveTextContent('71%');
    expect(screen.getByTestId('weather-condition')).toHaveTextContent('Partly Cloudy');

    const citySelect = screen.getByLabelText(/select global city/i);
    const options = citySelect.querySelectorAll('option');
    expect(options.length).toBeGreaterThanOrEqual(5);
    expect(GLOBAL_CITIES.length).toBeGreaterThanOrEqual(5);
    expect(options[0]).toHaveValue('kathmandu');
    expect(options[0]).toHaveTextContent(/kathmandu, nepal/i);
    expect(citySelect).toHaveValue('kathmandu');

    await user.selectOptions(citySelect, 'tokyo');

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });
    expect(await screen.findByTestId('weather-temperature')).toHaveTextContent('25°C');
    expect(screen.getByTestId('weather-humidity')).toHaveTextContent('48%');
    expect(screen.getByTestId('weather-condition')).toHaveTextContent('Clear Sky');
  });

  it('navigates across /, /about, and /contact using the shared Navbar without reload', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(createOpenMeteoResponse({ temp: 20, humidity: 55, weatherCode: 1 }))
    );
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/']}>
        <AppShell />
      </MemoryRouter>
    );

    expect(await screen.findByRole('heading', { name: /global weather dashboard/i })).toBeInTheDocument();

    const primaryNav = within(screen.getByRole('navigation', { name: /primary/i }));

    await user.click(primaryNav.getByRole('link', { name: /^about$/i }));
    expect(screen.getByRole('heading', { name: /how atmos almanac is built/i })).toBeInTheDocument();
    expect(screen.getByText(/react 19/i)).toBeInTheDocument();

    await user.click(primaryNav.getByRole('link', { name: /^contact$/i }));
    expect(screen.getByRole('heading', { name: /contact the atmos almanac team/i })).toBeInTheDocument();

    const nameInput = screen.getByLabelText(/^name$/i);
    const emailInput = screen.getByLabelText(/^email$/i);
    const messageTextarea = screen.getByLabelText(/^message$/i);

    expect(nameInput.tagName).toBe('INPUT');
    expect(emailInput.tagName).toBe('INPUT');
    expect(messageTextarea.tagName).toBe('TEXTAREA');

    await user.type(nameInput, 'Grace Hopper');
    await user.type(emailInput, 'grace@example.com');
    await user.type(messageTextarea, 'Please add Nairobi to the weather station list.');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByRole('status')).toHaveTextContent(/grace hopper/i);
  });

  it('persists temperature unit and theme preferences in localStorage across remounts', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(createOpenMeteoResponse({ temp: 20, humidity: 50, weatherCode: 0 }))
    );
    const user = userEvent.setup();

    const firstRender = render(
      <MemoryRouter initialEntries={['/']}>
        <AppShell />
      </MemoryRouter>
    );

    expect(await screen.findByTestId('weather-temperature')).toHaveTextContent('20°C');

    const unitButtons = screen.getAllByRole('button', { name: /switch temperature unit/i });
    await user.click(unitButtons[0]);

    expect(screen.getByTestId('weather-temperature')).toHaveTextContent('68°F');
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEYS.UNIT))).toBe('F');

    const themeButtons = screen.getAllByRole('button', { name: /switch theme to/i });
    const initialTheme = document.documentElement.getAttribute('data-theme');
    await user.click(themeButtons[0]);

    const updatedTheme = initialTheme === 'dark' ? 'light' : 'dark';
    expect(document.documentElement.getAttribute('data-theme')).toBe(updatedTheme);
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEYS.THEME))).toBe(updatedTheme);

    firstRender.unmount();

    render(
      <MemoryRouter initialEntries={['/']}>
        <AppShell />
      </MemoryRouter>
    );

    expect(await screen.findByTestId('weather-temperature')).toHaveTextContent('68°F');
    expect(document.documentElement.getAttribute('data-theme')).toBe(updatedTheme);
  });
});
