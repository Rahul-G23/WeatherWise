export default function WeatherIcon({ type = 'cloudy', size = 64 }) {
  if (type === 'clear-day') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="wwSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="65%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </radialGradient>
        </defs>
        <g stroke="#FBBF24" strokeWidth="3" strokeLinecap="round">
          <line x1="32" y1="6" x2="32" y2="12" />
          <line x1="32" y1="52" x2="32" y2="58" />
          <line x1="6" y1="32" x2="12" y2="32" />
          <line x1="52" y1="32" x2="58" y2="32" />
          <line x1="13.6" y1="13.6" x2="17.9" y2="17.9" />
          <line x1="46.1" y1="46.1" x2="50.4" y2="50.4" />
          <line x1="13.6" y1="50.4" x2="17.9" y2="46.1" />
          <line x1="46.1" y1="17.9" x2="50.4" y2="13.6" />
        </g>
        <circle cx="32" cy="32" r="13.5" fill="url(#wwSun)" />
      </svg>
    );
  }

  if (type === 'clear-night') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="wwMoon" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E0E7FF" />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
        </defs>
        <path
          d="M42.5 39.2A16.5 16.5 0 0 1 24.8 21.5c0-2.6.6-5.1 1.7-7.3A17.5 17.5 0 1 0 49.8 37.5c-2.2 1.1-4.7 1.7-7.3 1.7Z"
          fill="url(#wwMoon)"
        />
        <circle cx="46" cy="18" r="2.2" fill="#7CFF67" />
        <circle cx="51" cy="26" r="1.5" fill="#38BDF8" />
      </svg>
    );
  }

  if (type === 'rain') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M46 40H20a9.5 9.5 0 0 1-1.2-18.9A12.5 12.5 0 0 1 43.2 23a8 8 0 0 1 2.8 17Z"
          fill="#CBD5E1"
        />
        <g stroke="#38BDF8" strokeWidth="3" strokeLinecap="round">
          <line x1="24" y1="45" x2="21" y2="53" />
          <line x1="33" y1="45" x2="30" y2="53" />
          <line x1="42" y1="45" x2="39" y2="53" />
        </g>
      </svg>
    );
  }

  if (type === 'snow') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M46 39H20a9.5 9.5 0 0 1-1.2-18.9A12.5 12.5 0 0 1 43.2 22a8 8 0 0 1 2.8 17Z"
          fill="#E2E8F0"
        />
        <g fill="#7DD3FC">
          <circle cx="23" cy="47" r="2.5" />
          <circle cx="32" cy="50" r="2.5" />
          <circle cx="41" cy="47" r="2.5" />
        </g>
      </svg>
    );
  }

  if (type === 'thunderstorm') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          d="M46 39H20a9.5 9.5 0 0 1-1.2-18.9A12.5 12.5 0 0 1 43.2 22a8 8 0 0 1 2.8 17Z"
          fill="#94A3B8"
        />
        <path d="M34 39l-5 9h6l-4 10 11-12h-6l4-7h-6Z" fill="#FBBF24" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="wwCloud" x1="16" y1="22" x2="50" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>
      <path
        d="M46 46H20a10 10 0 0 1-1.3-19.9A13 13 0 0 1 44 28.5a8.5 8.5 0 0 1 2 17.5Z"
        fill="url(#wwCloud)"
      />
    </svg>
  );
}
