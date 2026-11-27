import { useRef } from 'react';
import './GlareCard.css';

export default function GlareCard({ children, className = '', as: Component = 'div', ...props }) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={cardRef}
      className={`glass-panel glare-card ${className}`}
      onPointerMove={handlePointerMove}
      {...props}
    >
      {children}
    </Component>
  );
}
