const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Fetch real-time current weather, 5-day daily forecast, and hourly telemetry
 * from the Open-Meteo Forecast API.
 * @param {number} latitude
 * @param {number} longitude
 * @returns {Promise<Object>}
 */
export async function fetchWeatherForecast(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'weather_code',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'uv_index',
    ].join(','),
    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'weather_code',
      'wind_speed_10m',
      'visibility',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_probability_max',
    ].join(','),
    timezone: 'auto',
    forecast_days: '5',
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Weather API unavailable (HTTP ${response.status})`);
  }
  const data = await response.json();
  if (!data?.current || !data?.daily || !data?.hourly) {
    throw new Error('Incomplete weather telemetry received from Open-Meteo.');
  }
  return data;
}
