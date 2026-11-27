import { useCallback, useEffect, useRef, useState } from 'react';
import AuroraBackground from './components/reactbits/AuroraBackground';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import Forecast from './components/Forecast';
import WeatherCharts from './components/WeatherCharts';
import LoadingSkeleton from './components/LoadingSkeleton';
import Footer from './components/Footer';
import { searchCities } from './services/geocodingService';
import { fetchWeatherForecast } from './services/weatherService';
import { interpretWeatherCode } from './utils/weatherUtils';

const DEFAULT_CITY = {
  name: 'Bengaluru',
  country: 'India',
  latitude: 12.9716,
  longitude: 77.5946,
};

export default function App() {
  const [unit, setUnit] = useState('C');
  const [city, setCity] = useState(DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const debounceRef = useRef(null);

  const loadWeather = useCallback(async (targetCity) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchWeatherForecast(targetCity.latitude, targetCity.longitude);
      setCity(targetCity);
      setWeatherData(data);
      setSelectedDayIndex(0);
    } catch (err) {
      setError(err.message || 'Unable to fetch weather telemetry. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather(DEFAULT_CITY);
  }, [loadWeather]);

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

  const wx = weatherData
    ? interpretWeatherCode(weatherData.current.weather_code, Boolean(weatherData.current.is_day))
    : { scene: 'cloudy' };

  return (
    <>
      <AuroraBackground scene={wx.scene} />
      <div id="top" className="app-shell">
        <Navbar
          unit={unit}
          onUnitChange={setUnit}
          onLocate={() => {}}
          onRefresh={() => loadWeather(city)}
          isRefreshing={loading}
        />

        <SearchBar
          suggestions={suggestions}
          recentCities={[]}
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
          <>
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
              selectedDayIndex={selectedDayIndex}
              unit={unit}
            />
          </>
        ) : null}

        <Footer />
      </div>
    </>
  );
}
