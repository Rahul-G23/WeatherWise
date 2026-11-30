import GlareCard from './reactbits/GlareCard';
import BlurText from './reactbits/BlurText';
import DecryptedText from './reactbits/DecryptedText';
import WeatherIcon from './WeatherIcon';
import { formatClock, formatTemp, interpretWeatherCode } from '../utils/weatherUtils';

export default function CurrentWeather({ city, weatherData, unit }) {
  const { current, daily, timezone_abbreviation: tzAbbr } = weatherData;
  const wx = interpretWeatherCode(current.weather_code, Boolean(current.is_day));
  const cityLabel = city.country ? `${city.name}, ${city.country}` : city.name;

  return (
    <GlareCard as="section" id="overview" className="hero-card" aria-label="Current Weather">
      <div className="hero-header">
        <div>
          <h1 className="city-heading font-display">
            <BlurText text={cityLabel} />
          </h1>
          {city.approximate && (
            <p className="hero-location-note">Approximate location based on your IP address</p>
          )}
          <p className="hero-timestamp">
            Local time: {formatClock(current.time)} • {tzAbbr || 'Local'}
          </p>
        </div>
        <div className="hero-icon-wrap">
          <WeatherIcon type={wx.iconType} size={80} />
        </div>
      </div>

      <div className="hero-temp-row">
        <div className="hero-temp font-display">
          <DecryptedText text={formatTemp(current.temperature_2m, unit)} />
        </div>
        <div className="hero-condition-meta">
          <span className="hero-condition-label">{wx.label}</span>
          <span className="hero-condition-desc">{wx.description}</span>
        </div>
      </div>

      <div className="hero-footer">
        <div className="hero-stat-pill">
          <span>Feels like</span>
          <strong className="font-mono">
            <DecryptedText text={formatTemp(current.apparent_temperature, unit)} />
          </strong>
        </div>
        <div className="hero-stat-pill">
          <span>High / Low</span>
          <strong className="font-mono">
            <DecryptedText
              text={`${formatTemp(daily.temperature_2m_max[0], unit, false)} / ${formatTemp(
                daily.temperature_2m_min[0],
                unit,
                false
              )}`}
            />
          </strong>
        </div>
      </div>
    </GlareCard>
  );
}
