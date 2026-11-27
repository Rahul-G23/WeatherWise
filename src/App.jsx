import { useState } from 'react';
import AuroraBackground from './components/reactbits/AuroraBackground';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeatherDetails from './components/WeatherDetails';
import Footer from './components/Footer';
import { MOCK_CITY, MOCK_WEATHER_DATA } from './data/mockWeather';
import { interpretWeatherCode } from './utils/weatherUtils';

export default function App() {
  const [unit, setUnit] = useState('C');
  const wx = interpretWeatherCode(
    MOCK_WEATHER_DATA.current.weather_code,
    Boolean(MOCK_WEATHER_DATA.current.is_day)
  );

  return (
    <>
      <AuroraBackground scene={wx.scene} />
      <div id="top" className="app-shell">
        <Navbar
          unit={unit}
          onUnitChange={setUnit}
          onLocate={() => {}}
          onRefresh={() => {}}
        />

        <SearchBar
          suggestions={[]}
          recentCities={[MOCK_CITY]}
          onQueryChange={() => {}}
          onSelectCity={() => {}}
          onDirectSearch={() => {}}
        />

        <div className="status-banner status-banner--info">
          <span>Phase 2 UI Preview — Displaying sample mock data before live Open-Meteo integration.</span>
        </div>

        <main className="hero-grid">
          <CurrentWeather city={MOCK_CITY} weatherData={MOCK_WEATHER_DATA} unit={unit} />
          <WeatherDetails weatherData={MOCK_WEATHER_DATA} unit={unit} />
        </main>

        <section id="forecast" className="glass-panel section-panel">
          <div className="section-header">
            <div>
              <h2 className="section-title">5-Day Forecast</h2>
              <p className="section-subtitle">Interactive forecast carousel will connect in Phase 4</p>
            </div>
          </div>
        </section>

        <section id="analytics" className="glass-panel section-panel">
          <div className="section-header">
            <div>
              <h2 className="section-title">Weather Analytics</h2>
              <p className="section-subtitle">Chart.js trends &amp; hourly projections will connect in Phase 4</p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
