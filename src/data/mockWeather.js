/**
 * Phase 2 Preview Mock Data (clearly labeled as preview data until Phase 3 API integration)
 */
export const MOCK_CITY = {
  name: 'Bengaluru',
  country: 'India',
  latitude: 12.9716,
  longitude: 77.5946,
};

const today = new Date();
const days = Array.from({ length: 5 }, (_, i) => {
  const d = new Date(today);
  d.setDate(today.getDate() + i);
  return d.toISOString().split('T')[0];
});

const hourlyTimes = [];
const hourlyTemps = [];
const hourlyPrecip = [];
const hourlyWind = [];
const hourlyVisibility = [];

days.forEach((day, dIdx) => {
  for (let h = 0; h < 24; h++) {
    const hh = String(h).padStart(2, '0');
    hourlyTimes.push(`${day}T${hh}:00`);
    hourlyTemps.push(Math.round(20 + Math.sin(((h - 6) / 24) * Math.PI * 2) * 5 + (dIdx % 2)));
    hourlyPrecip.push(h > 14 && h < 20 ? 35 : 10);
    hourlyWind.push(11 + (h % 7));
    hourlyVisibility.push(10000);
  }
});

export const MOCK_WEATHER_DATA = {
  timezone_abbreviation: 'IST',
  current: {
    time: `${days[0]}T14:00`,
    temperature_2m: 26,
    relative_humidity_2m: 58,
    apparent_temperature: 27,
    is_day: 1,
    weather_code: 2,
    surface_pressure: 1014,
    wind_speed_10m: 14,
    wind_direction_10m: 225,
    uv_index: 6.2,
  },
  hourly: {
    time: hourlyTimes,
    temperature_2m: hourlyTemps,
    precipitation_probability: hourlyPrecip,
    wind_speed_10m: hourlyWind,
    visibility: hourlyVisibility,
  },
  daily: {
    time: days,
    weather_code: [2, 1, 61, 3, 0],
    temperature_2m_max: [28, 29, 24, 25, 28],
    temperature_2m_min: [18, 19, 17, 18, 18],
    sunrise: days.map((d) => `${d}T06:18`),
    sunset: days.map((d) => `${d}T18:04`),
    uv_index_max: [7.1, 7.5, 4.2, 5.8, 8.0],
    precipitation_probability_max: [25, 10, 80, 40, 5],
  },
};
