import { useEffect, useState } from 'react';

const CHARS = '0123456789%°kmhPa+-';

export default function DecryptedText({ text, duration = 380, className = '' }) {
  const target = String(text ?? '');
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !target) {
      setDisplay(target);
      return;
    }

    let frameId;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const revealed = Math.floor(progress * target.length);

      let next = '';
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        if (i < revealed || ch === ' ' || ch === '/' || ch === '°') {
          next += ch;
        } else {
          next += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }

      setDisplay(next);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration]);

  return <span className={className}>{display}</span>;
}
