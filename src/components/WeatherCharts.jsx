import { useMemo, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import {
  convertTemp,
  convertWind,
  formatClock,
  formatTemp,
  formatWind,
} from '../utils/weatherUtils';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const METRIC_STYLES = {
  temperature: {
    color: '#38BDF8',
    fillTop: 'rgba(56, 189, 248, 0.34)',
    fillBottom: 'rgba(82, 39, 255, 0.02)',
  },
  precipitation: {
    color: '#818CF8',
    fillTop: 'rgba(82, 39, 255, 0.38)',
    fillBottom: 'rgba(82, 39, 255, 0.02)',
  },
  wind: {
    color: '#7CFF67',
    fillTop: 'rgba(124, 255, 103, 0.3)',
    fillBottom: 'rgba(124, 255, 103, 0.02)',
  },
};

export default function WeatherCharts({ weatherData, selectedDayIndex, unit }) {
  const [metric, setMetric] = useState('temperature');
  const [hourIndex, setHourIndex] = useState(12);

  const daySlice = useMemo(() => {
    const { hourly, daily } = weatherData;
    const start = selectedDayIndex * 24;
    const end = start + 24;
    const dateStr = daily.time[selectedDayIndex];
    const dateObj = new Date(`${dateStr}T12:00:00`);
    const dayLabel =
      selectedDayIndex === 0
        ? 'Today'
        : dateObj.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'short',
            day: 'numeric',
          });

    return {
      dayLabel,
      times: hourly.time.slice(start, end),
      temps: hourly.temperature_2m.slice(start, end),
      precip: hourly.precipitation_probability.slice(start, end),
      wind: hourly.wind_speed_10m.slice(start, end),
    };
  }, [weatherData, selectedDayIndex]);

  const safeHour = Math.min(hourIndex, Math.max(0, daySlice.times.length - 1));
  const unitSuffix =
    metric === 'temperature'
      ? `°${unit}`
      : metric === 'precipitation'
      ? '%'
      : unit === 'F'
      ? ' mph'
      : ' km/h';

  const chartData = useMemo(() => {
    const labels = daySlice.times.map((t) => formatClock(t));
    const values =
      metric === 'temperature'
        ? daySlice.temps.map((t) => convertTemp(t, unit))
        : metric === 'precipitation'
        ? daySlice.precip.map((p) => p ?? 0)
        : daySlice.wind.map((w) => convertWind(w, unit));

    const style = METRIC_STYLES[metric];

    return {
      labels,
      datasets: [
        {
          label: metric,
          data: values,
          borderColor: style.color,
          backgroundColor: (context) => {
            const { chart } = context;
            const { ctx, chartArea } = chart;
            if (!chartArea) return style.fillTop;
            const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
            gradient.addColorStop(0, style.fillTop);
            gradient.addColorStop(1, style.fillBottom);
            return gradient;
          },
          borderWidth: 2.5,
          fill: true,
          tension: 0.42,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: style.color,
          pointHoverBorderColor: '#ffffff',
          pointHoverBorderWidth: 2,
        },
      ],
    };
  }, [daySlice, metric, unit]);

  const chartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(12, 9, 26, 0.92)',
          titleColor: '#F8FAFC',
          bodyColor: '#38BDF8',
          borderColor: 'rgba(255, 255, 255, 0.14)',
          borderWidth: 1,
          padding: 10,
          displayColors: false,
          callbacks: {
            label: (ctx) => `${ctx.parsed.y}${unitSuffix}`,
          },
        },
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.04)' },
          ticks: {
            color: '#94A3B8',
            maxTicksLimit: 8,
            font: { family: "'JetBrains Mono', monospace", size: 11 },
          },
        },
        y: {
          suggestedMin: metric === 'precipitation' ? 0 : undefined,
          suggestedMax: metric === 'precipitation' ? 100 : undefined,
          grid: { color: 'rgba(255, 255, 255, 0.06)' },
          ticks: {
            color: '#94A3B8',
            font: { family: "'JetBrains Mono', monospace", size: 11 },
            callback: (val) => `${val}${unitSuffix}`,
          },
        },
      },
    }),
    [metric, unitSuffix]
  );

  return (
    <section id="analytics" className="glass-panel section-panel" aria-label="Weather Analytics">
      <div className="section-header">
        <div>
          <h2 className="section-title">Weather Analytics &amp; Hourly Scrubber</h2>
          <p className="section-subtitle">
            24-hour {metric} trend &bull; {daySlice.dayLabel}
          </p>
        </div>

        <div className="metric-tabs" role="tablist" aria-label="Analytics Metric">
          {['temperature', 'precipitation', 'wind'].map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={metric === m}
              className={`metric-tab ${metric === m ? 'is-active' : ''}`}
              onClick={() => setMetric(m)}
            >
              {m === 'temperature' ? 'Temperature' : m === 'precipitation' ? 'Precipitation' : 'Wind Speed'}
            </button>
          ))}
        </div>
      </div>

      {/* Hourly Scrubber */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div className="hourly-pill">
          <span className="hourly-pill-time font-mono">
            {formatClock(daySlice.times[safeHour])}
          </span>
          <div className="hourly-pill-metrics">
            <span>
              Temp: <strong className="font-mono">{formatTemp(daySlice.temps[safeHour], unit)}</strong>
            </span>
            <span>
              Precip: <strong className="font-mono">{daySlice.precip[safeHour] ?? 0}%</strong>
            </span>
            <span>
              Wind: <strong className="font-mono">{formatWind(daySlice.wind[safeHour] ?? 0, unit)}</strong>
            </span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={Math.max(0, daySlice.times.length - 1)}
          value={safeHour}
          onChange={(e) => setHourIndex(Number(e.target.value))}
          className="hourly-range"
          aria-label="Hourly forecast scrubber"
        />
        <div className="hourly-ticks font-mono">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>23:00</span>
        </div>
      </div>

      <div className="chart-container">
        <Line data={chartData} options={chartOptions} />
      </div>
    </section>
  );
}
