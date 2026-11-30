export function degreesToCompass(deg) {
  if (typeof deg !== 'number' || Number.isNaN(deg)) return '--';
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round((deg % 360) / 45) % 8];
}

export function getUvSeverity(uv) {
  if (uv < 3) return { label: 'Low', className: 'badge--low' };
  if (uv < 6) return { label: 'Moderate', className: 'badge--moderate' };
  if (uv < 8) return { label: 'High', className: 'badge--high' };
  if (uv < 11) return { label: 'Very High', className: 'badge--very-high' };
  return { label: 'Extreme', className: 'badge--extreme' };
}

export function convertTemp(tempC, unit = 'C') {
  if (typeof tempC !== 'number') return 0;
  return unit === 'F' ? Math.round((tempC * 9) / 5 + 32) : Math.round(tempC);
}

export function formatTemp(tempC, unit = 'C', includeUnit = true) {
  const val = convertTemp(tempC, unit);
  return includeUnit ? `${val}°${unit}` : `${val}°`;
}

export function convertWind(kmh, unit = 'C') {
  if (typeof kmh !== 'number') return 0;
  return unit === 'F' ? Math.round(kmh * 0.621371) : Math.round(kmh);
}

export function formatWind(kmh, unit = 'C') {
  const val = convertWind(kmh, unit);
  return unit === 'F' ? `${val} mph` : `${val} km/h`;
}

export function formatVisibility(meters, unit = 'C') {
  if (typeof meters !== 'number') return '--';
  return unit === 'F'
    ? `${(meters / 1609.34).toFixed(1)} mi`
    : `${(meters / 1000).toFixed(1)} km`;
}

export function formatClock(isoString) {
  if (!isoString) return '--:--';
  const timePart = isoString.split('T')[1];
  return timePart ? timePart.slice(0, 5) : '--:--';
}

export function getHourlyWindowStart(times, currentTime) {
  if (!Array.isArray(times) || times.length === 0 || !currentTime) return 0;

  const currentHour = currentTime.slice(0, 13);
  const startIndex = times.findIndex((time) => time.slice(0, 13) >= currentHour);
  return startIndex === -1 ? 0 : startIndex;
}

export function interpretWeatherCode(code, isDay = true) {
  if (code === 0) {
    return {
      label: isDay ? 'Clear Sky' : 'Clear Night',
      description: isDay ? 'Unobstructed solar radiation' : 'Calm nocturnal visibility',
      scene: isDay ? 'clear' : 'cloudy',
      iconType: isDay ? 'clear-day' : 'clear-night',
    };
  }
  if (code >= 1 && code <= 3) {
    const labels = { 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast' };
    return {
      label: labels[code],
      description: code === 3 ? 'Dense cloud cover aloft' : 'Scattered atmospheric clouds',
      scene: code === 1 && isDay ? 'clear' : 'cloudy',
      iconType: 'cloudy',
    };
  }
  if (code === 45 || code === 48) {
    return {
      label: 'Foggy',
      description: 'Reduced surface visibility',
      scene: 'cloudy',
      iconType: 'cloudy',
    };
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    const isHeavy = code >= 63 || code >= 81;
    return {
      label: isHeavy ? 'Heavy Rain' : 'Light Rain',
      description: isHeavy ? 'Active precipitation bands' : 'Light drizzle & showers',
      scene: 'rain',
      iconType: 'rain',
    };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return {
      label: 'Snowfall',
      description: 'Sub-zero crystalline precipitation',
      scene: 'snow',
      iconType: 'snow',
    };
  }
  if (code >= 95) {
    return {
      label: 'Thunderstorm',
      description: 'Convective storm & lightning activity',
      scene: 'thunderstorm',
      iconType: 'thunderstorm',
    };
  }
  return {
    label: 'Cloudy',
    description: 'Variable atmospheric conditions',
    scene: 'cloudy',
    iconType: 'cloudy',
  };
}
