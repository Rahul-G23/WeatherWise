import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import AuroraBackground from './components/reactbits/AuroraBackground';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';
import WeatherCharts from './components/WeatherCharts';
import LoadingSkeleton from './components/LoadingSkeleton';
import Footer from './components/Footer';
import { useLocalStorage } from './hooks/useLocalStorage';
import { locateByIp, reverseGeocode, searchCities } from './services/geocodingService';
import { fetchWeatherForecast } from './services/weatherService';
import { interpretWeatherCode } from './utils/weatherUtils';

const DEFAULT_CITY = {
  name: 'Bengaluru',
  country: 'India',
  latitude: 12.9716,
  longitude: 77.5946,
};

export default function App() {
  const [unit, setUnit] = useLocalStorage('weatherwise_unit', 'C');
  const [savedCity, setSavedCity] = useLocalStorage('weatherwise_last_city', DEFAULT_CITY);
  const [recentCities, setRecentCities] = useLocalStorage('weatherwise_recent_cities', []);

  const [city, setCity] = useState(savedCity || DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const debounceRef = useRef(null);

  const recordRecentCity = useCallback(
    (targetCity) => {
      setRecentCities((prev) => {
        const filtered = prev.filter(
          (c) =>
            !(
              Math.abs(c.latitude - targetCity.latitude) < 0.05 &&
              Math.abs(c.longitude - targetCity.longitude) < 0.05
            )
        );
        return [targetCity, ...filtered].slice(0, 5);
      });
    },
    [setRecentCities]
  );

  const loadWeather = useCallback(
    async (targetCity, { saveRecent = true } = {}) => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchWeatherForecast(targetCity.latitude, targetCity.longitude);
        setCity(targetCity);
        setSavedCity(targetCity);
        setWeatherData(data);
        setSelectedDayIndex(0);
        if (saveRecent) {
          recordRecentCity(targetCity);
        }
      } catch (err) {
        setError(err.message || 'Unable to fetch weather telemetry. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [recordRecentCity, setSavedCity]
  );

  useEffect(() => {
    loadWeather(savedCity || DEFAULT_CITY, { saveRecent: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleQueryChange = (q) => {
    clearTimeout(debounceRef.current);
    if (q.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      try {
        const results = await searchCities(q);
        setSuggestions(results);
      } catch {
        setSuggestions([]);
      }
    }, 260);
  };

  const handleDirectSearch = async (query) => {
    setError('');
    try {
      const results = await searchCities(query);
      if (results.length === 0) {
        setError(`No matching city found for "${query}". Please check the spelling.`);
        return;
      }
      loadWeather(results[0]);
    } catch (err) {
      setError(err.message || 'City search failed.');
    }
  };

  const fallbackToIpLocation = async (reason) => {
    try {
      const targetCity = await locateByIp();
      await loadWeather(targetCity);
    } catch (err) {
      const details = err.message || 'Approximate location lookup failed.';
      setError(`${reason} ${details}`);
    } finally {
      setIsLocating(false);
    }
  };

  const handleLocate = () => {
    setIsLocating(true);
    setError('');

    if (window.isSecureContext === false) {
      fallbackToIpLocation('Precise browser location is unavailable.');
      return;
    }

    if (!navigator.geolocation) {
      fallbackToIpLocation('Geolocation is not supported by this browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const geo = await reverseGeocode(latitude, longitude);
          await loadWeather({
            name: geo.name,
            country: geo.country,
            latitude,
            longitude,
          });
        } catch (err) {
          setError(err.message || 'Unable to load weather for your current location.');
        } finally {
          setIsLocating(false);
        }
      },
      (err) => {
        const messages = {
          1: 'Browser location permission was denied.',
          2: 'Your device could not determine a precise location.',
          3: 'Browser location timed out.',
        };
        fallbackToIpLocation(messages[err.code] || 'Precise browser location is unavailable.');
      },
      { enableHighAccuracy: true, maximumAge: 300000, timeout: 20000 }
    );
  };

  const wx = weatherData
    ? interpretWeatherCode(weatherData.current.weather_code, Boolean(weatherData.current.is_day))
    : { scene: 'cloudy' };

  return (
    <MotionConfig reducedMotion="user">
      <AuroraBackground scene={wx.scene} />
      <div id="top" className="app-shell">
        <Navbar
          unit={unit}
          onUnitChange={setUnit}
          onLocate={handleLocate}
          onRefresh={() => loadWeather(city, { saveRecent: false })}
          isLocating={isLocating}
          isRefreshing={loading}
        />

        <SearchBar
          suggestions={suggestions}
          recentCities={recentCities}
          onQueryChange={handleQueryChange}
          onSelectCity={(selected) => loadWeather(selected)}
          onDirectSearch={handleDirectSearch}
        />

        {error && (
          <div className="status-banner status-banner--error" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="banner-dismiss"
              onClick={() => setError('')}
              aria-label="Dismiss error"
            >
              &times;
            </button>
          </div>
        )}

        {loading && !weatherData ? (
          <LoadingSkeleton />
        ) : weatherData ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}
          >
            <main className="hero-grid">
              <CurrentWeather city={city} weatherData={weatherData} unit={unit} />
              <WeatherDetails weatherData={weatherData} unit={unit} />
            </main>

            <Forecast
              daily={weatherData.daily}
              selectedDayIndex={selectedDayIndex}
              onSelectDay={setSelectedDayIndex}
              unit={unit}
            />

            <WeatherCharts
              weatherData={weatherData}
              unit={unit}
            />
          </motion.div>
        ) : (
          <div className="glass-panel section-panel" style={{ textAlign: 'center' }}>
            <h2 className="section-title">No Weather Telemetry Loaded</h2>
            <p className="section-subtitle" style={{ marginTop: '0.4rem' }}>
              Search for a city above or click &ldquo;My Location&rdquo; to load real-time forecasts.
            </p>
          </div>
        )}

        <Footer />
      </div>
    </MotionConfig>
  );
}
