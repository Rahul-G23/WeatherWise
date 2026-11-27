import './BlurText.css';

export default function BlurText({ text, className = '', delayStep = 75 }) {
  const words = String(text || '').split(' ');

  return (
    <span className={className} key={text}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span
            className="blur-text-word"
            style={{ animationDelay: `${idx * delayStep}ms` }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
