const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const REVERSE_GEO_URL = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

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
