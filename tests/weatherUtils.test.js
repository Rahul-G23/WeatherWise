import test from 'node:test';
import assert from 'node:assert/strict';
import {
  convertTemp,
  convertWind,
  degreesToCompass,
  formatClock,
  formatTemp,
  formatVisibility,
  formatWind,
  getUvSeverity,
  interpretWeatherCode,
} from '../src/utils/weatherUtils.js';
import { searchCities } from '../src/services/geocodingService.js';
import { fetchWeatherForecast } from '../src/services/weatherService.js';

test('temperature conversion and formatting (°C / °F)', () => {
  assert.equal(convertTemp(0, 'C'), 0);
  assert.equal(convertTemp(0, 'F'), 32);
  assert.equal(convertTemp(25, 'F'), 77);
  assert.equal(formatTemp(20, 'C'), '20°C');
  assert.equal(formatTemp(20, 'F'), '68°F');
});

test('wind and visibility conversions', () => {
  assert.equal(convertWind(100, 'C'), 100);
  assert.equal(convertWind(100, 'F'), 62);
  assert.equal(formatWind(16, 'C'), '16 km/h');
  assert.equal(formatWind(16, 'F'), '10 mph');
  assert.equal(formatVisibility(10000, 'C'), '10.0 km');
  assert.equal(formatVisibility(1609.34, 'F'), '1.0 mi');
});

test('compass bearing mapping', () => {
  assert.equal(degreesToCompass(0), 'N');
  assert.equal(degreesToCompass(45), 'NE');
  assert.equal(degreesToCompass(90), 'E');
  assert.equal(degreesToCompass(225), 'SW');
  assert.equal(degreesToCompass(Number.NaN), '--');
});

test('UV severity classification', () => {
  assert.equal(getUvSeverity(1).label, 'Low');
  assert.equal(getUvSeverity(4).label, 'Moderate');
  assert.equal(getUvSeverity(7).label, 'High');
  assert.equal(getUvSeverity(9).label, 'Very High');
  assert.equal(getUvSeverity(12).label, 'Extreme');
});

test('WMO weather code interpretation and clock formatting', () => {
  assert.equal(interpretWeatherCode(0, true).scene, 'clear');
  assert.equal(interpretWeatherCode(0, false).scene, 'cloudy');
  assert.equal(interpretWeatherCode(61, true).scene, 'rain');
  assert.equal(interpretWeatherCode(73, true).scene, 'snow');
  assert.equal(interpretWeatherCode(95, true).scene, 'thunderstorm');
  assert.equal(formatClock('2026-11-27T09:45'), '09:45');
});

test('Open-Meteo geocoding handles valid and invalid city queries', async () => {
  const valid = await searchCities('London');
  assert.ok(valid.length > 0);
  assert.equal(valid[0].name, 'London');

  const invalid = await searchCities('zzzznotacity12345xyz');
  assert.equal(invalid.length, 0);
});

test('Open-Meteo forecast returns current, 5-day daily, and hourly telemetry', async () => {
  const data = await fetchWeatherForecast(51.5074, -0.1278);
  assert.equal(typeof data.current.temperature_2m, 'number');
  assert.equal(data.daily.time.length, 5);
  assert.ok(data.hourly.time.length >= 24);
});
