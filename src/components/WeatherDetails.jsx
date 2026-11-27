import { Droplets, Eye, Gauge, Navigation, Sun, Sunrise, Wind } from 'lucide-react';
import GlareCard from './reactbits/GlareCard';
import DecryptedText from './reactbits/DecryptedText';
import {
  degreesToCompass,
  formatClock,
  formatVisibility,
  formatWind,
  getUvSeverity,
} from '../utils/weatherUtils';

export default function WeatherDetails({ weatherData, unit }) {
  const { current, daily, hourly } = weatherData;
  const compass = degreesToCompass(current.wind_direction_10m);
  const uvVal = typeof current.uv_index === 'number' ? current.uv_index : daily.uv_index_max[0] || 0;
  const uvInfo = getUvSeverity(uvVal);

  const hourPrefix = current.time ? `${current.time.slice(0, 13)}:00` : '';
  const hourIdx = Math.max(0, hourly.time.indexOf(hourPrefix));
  const visMeters = hourly.visibility?.[hourIdx] ?? hourly.visibility?.[0] ?? 10000;

  return (
    <section id="telemetry" className="telemetry-grid" aria-label="Climate Telemetry">
      <GlareCard as="article" className="telemetry-card">
        <div className="telemetry-top">
          <span>Humidity</span>
          <Droplets size={18} className="telemetry-icon" />
        </div>
        <div className="telemetry-value font-mono">
          <DecryptedText text={`${Math.round(current.relative_humidity_2m)}%`} />
        </div>
        <div className="telemetry-sub">
          {current.relative_humidity_2m > 75
            ? 'High atmospheric moisture'
            : current.relative_humidity_2m < 35
            ? 'Dry air mass'
            : 'Comfortable moisture'}
        </div>
      </GlareCard>

      <GlareCard as="article" className="telemetry-card">
        <div className="telemetry-top">
          <span>Wind</span>
          <Wind size={18} className="telemetry-icon" />
        </div>
        <div className="telemetry-value font-mono">
          <DecryptedText text={formatWind(current.wind_speed_10m, unit)} />
        </div>
        <div className="telemetry-sub">
          <span
            className="wind-compass"
            style={{ transform: `rotate(${current.wind_direction_10m}deg)` }}
            aria-hidden="true"
          >
            <Navigation size={12} />
          </span>
          <span>
            Direction: {compass} ({Math.round(current.wind_direction_10m)}°)
          </span>
        </div>
      </GlareCard>

      <GlareCard as="article" className="telemetry-card">
        <div className="telemetry-top">
          <span>Pressure</span>
          <Gauge size={18} className="telemetry-icon" />
        </div>
        <div className="telemetry-value font-mono">
          <DecryptedText text={`${Math.round(current.surface_pressure)} hPa`} />
        </div>
        <div className="telemetry-sub">Sea-level barometric</div>
      </GlareCard>

      <GlareCard as="article" className="telemetry-card">
        <div className="telemetry-top">
          <span>Visibility</span>
          <Eye size={18} className="telemetry-icon" />
        </div>
        <div className="telemetry-value font-mono">
          <DecryptedText text={formatVisibility(visMeters, unit)} />
        </div>
        <div className="telemetry-sub">Optical clarity</div>
      </GlareCard>

      <GlareCard as="article" className="telemetry-card">
        <div className="telemetry-top">
          <span>UV Index</span>
          <Sun size={18} className="telemetry-icon" />
        </div>
        <div className="telemetry-value font-mono">
          <DecryptedText text={uvVal.toFixed(1)} />
        </div>
        <div className="telemetry-sub">
          <span className={`badge ${uvInfo.className}`}>{uvInfo.label}</span>
        </div>
      </GlareCard>

      <GlareCard as="article" className="telemetry-card">
        <div className="telemetry-top">
          <span>Solar Cycle</span>
          <Sunrise size={18} className="telemetry-icon" />
        </div>
        <div className="sun-times">
          <div className="sun-row">
            <span>Sunrise</span>
            <strong className="font-mono">{formatClock(daily.sunrise[0])}</strong>
          </div>
          <div className="sun-row">
            <span>Sunset</span>
            <strong className="font-mono">{formatClock(daily.sunset[0])}</strong>
          </div>
        </div>
        <div className="telemetry-sub">Local solar horizon</div>
      </GlareCard>
    </section>
  );
}
