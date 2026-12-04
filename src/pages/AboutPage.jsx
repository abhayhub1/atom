import { Link } from 'react-router-dom';

const BUILD_STACK = [
  {
    name: 'React 19',
    role: 'UI Component Architecture',
    detail:
      'Functional components, custom hooks (useWeather, useLocalStorage), and Context API for clean state separation without infinite render loops.',
  },
  {
    name: 'React Router v7',
    role: 'Client-Side SPA Routing',
    detail:
      'Seamless navigation across Dashboard (/), About (/about), and Contact (/contact) via declarative NavLink and Route views without full-page reloads.',
  },
  {
    name: 'Open-Meteo REST API',
    role: 'Live Telemetry Engine',
    detail:
      'Zero-config public weather endpoint fetched asynchronously via native Fetch API with AbortController request cancellation, plus optional OpenWeatherMap support.',
  },
  {
    name: 'Web Storage API',
    role: 'Persistent Preferences',
    detail:
      'Temperature unit (°C / °F) and visual theme (Light / Dark) stay synchronized with window.localStorage across browser refreshes and restarts.',
  },
  {
    name: 'Vite + CSS Tokens',
    role: 'Build Tooling & Responsive UI',
    detail:
      'Fast ES module bundling with responsive CSS Grid/Flexbox layouts and semantic custom properties for accessible contrast in both themes.',
  },
  {
    name: 'Vitest + Testing Library',
    role: 'Automated Verification',
    detail:
      'Unit and integration tests validating routing, useEffect data fetching, controlled dropdown updates, form accessibility, and localStorage sync.',
  },
];

/**
 * Static informational route (/about) detailing the application's build stack and architecture.
 */
export function AboutPage() {
  return (
    <div className="page page--about">
      <section className="page-header">
        <p className="eyebrow">Architecture and stack</p>
        <h1>How Atmos Almanac is built</h1>
        <p className="lead">
          A client-side React application structured around isolated REST adapters, lifecycle-safe
          weather hooks, and local preference persistence.
        </p>
      </section>

      <section aria-label="Technology Stack" className="stack-grid">
        {BUILD_STACK.map((item) => (
          <article key={item.name} className="stack-card">
            <span className="stack-card__role">{item.role}</span>
            <h2 className="stack-card__title">{item.name}</h2>
            <p className="stack-card__detail">{item.detail}</p>
          </article>
        ))}
      </section>

      <section className="architecture-callout">
        <div>
          <h2>Modular Source Architecture</h2>
          <p>
            API integration lives in <code>src/services/weatherApi.js</code>, side-effect lifecycle
            and cancellation live in <code>src/hooks/useWeather.js</code>, and user preferences are
            isolated in <code>src/context/SettingsContext.jsx</code>.
          </p>
        </div>
        <Link to="/" className="btn btn--primary">
          Explore Live Dashboard
        </Link>
      </section>
    </div>
  );
}
