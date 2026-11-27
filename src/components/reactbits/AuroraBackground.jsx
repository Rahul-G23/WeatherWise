import './AuroraBackground.css';

const SCENE_PALETTES = {
  clear: ['#f59e0b', '#5227ff', '#38bdf8'],
  rain: ['#0284c7', '#1e3a8a', '#38bdf8'],
  snow: ['#bae6fd', '#6366f1', '#e0f2fe'],
  thunderstorm: ['#4c1d95', '#5227ff', '#1e1b4b'],
  cloudy: ['#5227ff', '#38bdf8', '#7cff67'],
};

/**
 * React Bits-inspired Aurora Background with weather-reactive palettes
 * and a static CSS fallback for reduced-motion / low-power devices.
 */
export default function AuroraBackground({ scene = 'cloudy' }) {
  const [c1, c2, c3] = SCENE_PALETTES[scene] || SCENE_PALETTES.cloudy;

  return (
    <div className="aurora-bg" aria-hidden="true">
      <div className="aurora-blob aurora-blob--1" style={{ background: c1 }} />
      <div className="aurora-blob aurora-blob--2" style={{ background: c2 }} />
      <div className="aurora-blob aurora-blob--3" style={{ background: c3 }} />
      <div className="aurora-vignette" />
    </div>
  );
}
