import { useState } from 'react';
import { CloudSun, LocateFixed, Menu, RefreshCw, X } from 'lucide-react';
import ShinyText from './reactbits/ShinyText';

export default function Navbar({
  unit,
  onUnitChange,
  onLocate,
  onRefresh,
  isLocating = false,
  isRefreshing = false,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="top-bar glass-panel">
      <div className="top-bar-left">
        <a href="#top" className="brand" aria-label="WeatherWise Home">
          <div className="brand-mark" aria-hidden="true">
            <CloudSun size={20} color="#ffffff" />
          </div>
          <div>
            <ShinyText text="WeatherWise" className="brand-title font-display" />
            <span className="brand-tag">Climate Telemetry</span>
          </div>
        </a>

        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Primary Navigation">
          <a href="#overview" onClick={() => setMenuOpen(false)}>Overview</a>
          <a href="#telemetry" onClick={() => setMenuOpen(false)}>Telemetry</a>
          <a href="#forecast" onClick={() => setMenuOpen(false)}>Forecast</a>
          <a href="#analytics" onClick={() => setMenuOpen(false)}>Analytics</a>
        </nav>
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="btn-glass"
          onClick={onLocate}
          disabled={isLocating}
          title="Use my current location"
        >
          <LocateFixed size={16} />
          <span className="btn-label-desktop">{isLocating ? 'Locating...' : 'My Location'}</span>
        </button>

        <button
          type="button"
          className="btn-glass btn-icon-only"
          onClick={onRefresh}
          disabled={isRefreshing}
          aria-label="Refresh weather data"
          title="Refresh weather"
        >
          <RefreshCw size={16} className={isRefreshing ? 'spin-icon' : ''} />
        </button>

        <div className="unit-toggle" role="group" aria-label="Temperature Unit">
          <button
            type="button"
            className={`unit-btn ${unit === 'C' ? 'is-active' : ''}`}
            onClick={() => onUnitChange('C')}
          >
            °C
          </button>
          <button
            type="button"
            className={`unit-btn ${unit === 'F' ? 'is-active' : ''}`}
            onClick={() => onUnitChange('F')}
          >
            °F
          </button>
        </div>

        <button
          type="button"
          className="btn-glass mobile-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  );
}
