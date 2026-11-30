import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { formatTemp, interpretWeatherCode } from '../utils/weatherUtils';

export default function Forecast({ daily, selectedDayIndex, onSelectDay, unit }) {
  const trackRef = useRef(null);

  const scrollByCard = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 220, behavior: 'smooth' });
  };

  return (
    <section id="forecast" className="glass-panel section-panel" aria-label="5-Day Forecast">
      <div className="section-header">
        <div>
          <h2 className="section-title">5-Day Forecast</h2>
          <p className="section-subtitle">
            Select a day to highlight its forecast; analytics show the next 24 hours
          </p>
        </div>
        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous forecast days"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => scrollByCard(1)}
            aria-label="Next forecast days"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="forecast-track" role="list">
        {daily.time.map((dateStr, idx) => {
          const dateObj = new Date(`${dateStr}T12:00:00`);
          const dayName =
            idx === 0
              ? 'Today'
              : dateObj.toLocaleDateString('en-US', { weekday: 'short' });
          const dateLabel = dateObj.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          });
          const wx = interpretWeatherCode(daily.weather_code[idx], true);
          const isActive = idx === selectedDayIndex;

          return (
            <button
              key={dateStr}
              type="button"
              role="listitem"
              aria-pressed={isActive}
              className={`forecast-card ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectDay(idx)}
            >
              <div className="forecast-day">{dayName}</div>
              <div className="forecast-date">{dateLabel}</div>
              <WeatherIcon type={wx.iconType} size={46} />
              <div className="forecast-cond">{wx.label}</div>
              <div className="forecast-temps font-mono">
                <span className="forecast-max">
                  {formatTemp(daily.temperature_2m_max[idx], unit, false)}
                </span>
                <span className="forecast-min">
                  {formatTemp(daily.temperature_2m_min[idx], unit, false)}
                </span>
              </div>
              <div className="forecast-precip font-mono">
                Precip {daily.precipitation_probability_max[idx] ?? 0}%
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
