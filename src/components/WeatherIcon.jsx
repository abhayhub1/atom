/**
 * Crisp inline SVG icons for normalized weather categories.
 */
export function WeatherIcon({ category = 'cloudy', className = '' }) {
  switch (category) {
    case 'clear':
      return (
        <svg
          className={className}
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="14" fill="currentColor" opacity="0.92" />
          <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
            <line x1="32" y1="6" x2="32" y2="12" />
            <line x1="32" y1="52" x2="32" y2="58" />
            <line x1="6" y1="32" x2="12" y2="32" />
            <line x1="52" y1="32" x2="58" y2="32" />
            <line x1="13.6" y1="13.6" x2="17.8" y2="17.8" />
            <line x1="46.2" y1="46.2" x2="50.4" y2="50.4" />
            <line x1="50.4" y1="13.6" x2="46.2" y2="17.8" />
            <line x1="17.8" y1="46.2" x2="13.6" y2="50.4" />
          </g>
        </svg>
      );

    case 'rain':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M20 40h25a10 10 0 0 0 1.4-19.9A14 14 0 0 0 19.6 17 11 11 0 0 0 20 40Z"
            fill="currentColor"
            opacity="0.88"
          />
          <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
            <line x1="22" y1="46" x2="19" y2="55" />
            <line x1="33" y1="46" x2="30" y2="55" />
            <line x1="44" y1="46" x2="41" y2="55" />
          </g>
        </svg>
      );

    case 'snow':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M20 38h25a10 10 0 0 0 1.4-19.9A14 14 0 0 0 19.6 15 11 11 0 0 0 20 38Z"
            fill="currentColor"
            opacity="0.88"
          />
          <g fill="currentColor">
            <circle cx="22" cy="48" r="2.6" />
            <circle cx="33" cy="52" r="2.6" />
            <circle cx="44" cy="48" r="2.6" />
          </g>
        </svg>
      );

    case 'storm':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M20 38h25a10 10 0 0 0 1.4-19.9A14 14 0 0 0 19.6 15 11 11 0 0 0 20 38Z"
            fill="currentColor"
            opacity="0.88"
          />
          <path
            d="M34 39l-6 10h6l-3 10 11-13h-6l4-7h-6Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'fog':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="3.6" strokeLinecap="round">
            <line x1="12" y1="22" x2="52" y2="22" opacity="0.65" />
            <line x1="8" y1="32" x2="56" y2="32" opacity="0.9" />
            <line x1="14" y1="42" x2="50" y2="42" opacity="0.75" />
            <line x1="20" y1="52" x2="44" y2="52" opacity="0.55" />
          </g>
        </svg>
      );

    case 'cloudy':
    default:
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M19 46h27a11 11 0 0 0 1.5-21.9A15 15 0 0 0 18.6 21 12 12 0 0 0 19 46Z"
            fill="currentColor"
            opacity="0.9"
          />
        </svg>
      );
  }
}
