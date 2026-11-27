import { useEffect, useRef, useState } from 'react';
import { Clock, Search, X } from 'lucide-react';

export default function SearchBar({
  suggestions = [],
  recentCities = [],
  onQueryChange,
  onSelectCity,
  onDirectSearch,
}) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInput = (e) => {
    const val = e.target.value;
    setQuery(val);
    setHighlightIdx(-1);
    setIsOpen(val.trim().length >= 2);
    onQueryChange?.(val);
  };

  const chooseCity = (city) => {
    setQuery('');
    setIsOpen(false);
    setHighlightIdx(-1);
    onSelectCity?.(city);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown' && suggestions.length > 0) {
      e.preventDefault();
      setIsOpen(true);
      setHighlightIdx((i) => Math.min(suggestions.length - 1, i + 1));
    } else if (e.key === 'ArrowUp' && suggestions.length > 0) {
      e.preventDefault();
      setHighlightIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (isOpen && suggestions[highlightIdx]) {
        chooseCity(suggestions[highlightIdx]);
      } else if (isOpen && suggestions[0]) {
        chooseCity(suggestions[0]);
      } else if (query.trim().length >= 2) {
        setIsOpen(false);
        onDirectSearch?.(query.trim());
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className="search-section" ref={wrapperRef}>
      <div className="search-box">
        <Search size={18} className="search-icon" aria-hidden="true" />
        <input
          type="text"
          className="search-input"
          value={query}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (query.trim().length >= 2) setIsOpen(true);
          }}
          placeholder="Search city worldwide (e.g., Tokyo, London, Bengaluru)..."
          aria-label="Search for a city"
          aria-autocomplete="list"
        />
        {query && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => {
              setQuery('');
              setIsOpen(false);
              onQueryChange?.('');
            }}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {isOpen && (
        <ul className="search-dropdown" role="listbox">
          {suggestions.length === 0 ? (
            <li className="search-option is-empty">No matching cities found</li>
          ) : (
            suggestions.map((city, idx) => (
              <li
                key={`${city.name}-${city.latitude}-${city.longitude}`}
                role="option"
                aria-selected={idx === highlightIdx}
                className={`search-option ${idx === highlightIdx ? 'is-highlighted' : ''}`}
                onClick={() => chooseCity(city)}
                onMouseEnter={() => setHighlightIdx(idx)}
              >
                <span className="search-option-name">{city.name}</span>
                <span className="search-option-sub">
                  {[city.admin1, city.country].filter(Boolean).join(', ')}
                </span>
              </li>
            ))
          )}
        </ul>
      )}

      {recentCities.length > 0 && (
        <div className="recent-cities" aria-label="Recently searched cities">
          <span className="recent-label">
            <Clock size={13} />
            Recent:
          </span>
          {recentCities.map((city) => (
            <button
              key={`${city.name}-${city.latitude}`}
              type="button"
              className="recent-chip"
              onClick={() => chooseCity(city)}
            >
              {city.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
