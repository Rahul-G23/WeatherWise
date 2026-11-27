import AuroraBackground from './components/reactbits/AuroraBackground';
import ShinyText from './components/reactbits/ShinyText';
import GlareCard from './components/reactbits/GlareCard';

export default function App() {
  return (
    <>
      <AuroraBackground scene="cloudy" />
      <div className="app-shell">
        <header className="glass-panel" style={{ padding: '1rem 1.5rem' }}>
          <h1 className="font-display" style={{ fontSize: '1.5rem' }}>
            <ShinyText text="WeatherWise" />
          </h1>
        </header>
        <main>
          <GlareCard style={{ padding: '2rem' }}>
            <p style={{ color: 'var(--text-secondary)' }}>
              WeatherWise Design System &amp; Layout Shell Ready.
            </p>
          </GlareCard>
        </main>
      </div>
    </>
  );
}
