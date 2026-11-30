const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const REVERSE_GEO_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client';
const IP_LOCATION_URL = 'https://ipwho.is/';

/**
 * Search cities worldwide using Open-Meteo Geocoding API.
 * @param {string} query
 * @returns {Promise<Array>}
 */
export async function searchCities(query) {
  const trimmed = String(query || '').trim();
  if (trimmed.length < 2) return [];

  const url = `${GEOCODING_URL}?name=${encodeURIComponent(trimmed)}&count=6&language=en&format=json`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`City search failed (HTTP ${response.status})`);
  }

  const data = await response.json();
  if (!Array.isArray(data.results)) return [];

  return data.results.map((item) => ({
    name: item.name,
    country: item.country || '',
    admin1: item.admin1 || '',
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone || 'auto',
  }));
}

/**
 * Resolve coordinates into a readable city/country label.
 * @param {number} lat
 * @param {number} lon
 * @returns {Promise<{name: string, country: string}>}
 */
export async function reverseGeocode(lat, lon) {
  try {
    const url = `${REVERSE_GEO_URL}?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Reverse geocoding failed');
    const data = await response.json();
    return {
      name: data.city || data.locality || data.principalSubdivision || 'Current Location',
      country: data.countryName || '',
    };
  } catch {
    return { name: 'Current Location', country: '' };
  }
}

/**
 * Estimate a location from the visitor's public IP address.
 * @returns {Promise<{name: string, country: string, latitude: number, longitude: number, approximate: boolean}>}
 */
export async function locateByIp() {
  const response = await fetch(IP_LOCATION_URL);
  if (!response.ok) {
    throw new Error(`Approximate location lookup failed (HTTP ${response.status})`);
  }

  const data = await response.json();
  if (
    data.success !== true ||
    !Number.isFinite(data.latitude) ||
    !Number.isFinite(data.longitude)
  ) {
    throw new Error(data.message || 'The location provider returned no usable coordinates.');
  }

  return {
    name: data.city || data.region || data.country || 'Nearby location',
    country: data.country || '',
    latitude: data.latitude,
    longitude: data.longitude,
    approximate: true,
  };
}
