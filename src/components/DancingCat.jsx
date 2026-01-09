import { useState } from 'react';
import catImage from '../assets/images/cat.svg';
import '../styles/animations.css';

function DancingCat() {
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleAnimation();
    }
  };

  return (
    <div className="dancing-cat-container">
      <h1 className="title">Dancing Cat</h1>
      <p className="description">
        Click the button to start or stop the dancing cat!
      </p>

      <div className="cat-wrapper">
        {isPlaying && (
          <div className="music-notes">
            <span className="note">🎵</span>
            <span className="note">🎶</span>
            <span className="note">🎵</span>
            <span className="note">🎶</span>
          </div>
        )}
        <img
          src={catImage}
          alt="Dancing Cat"
          className={`cat-image ${isPlaying ? 'dancing' : 'paused'}`}
        />
      </div>

      <div className="controls">
        <button
          className={`control-btn ${isPlaying ? 'playing' : ''}`}
          onClick={toggleAnimation}
          onKeyDown={handleKeyDown}
          aria-label={isPlaying ? 'Stop animation' : 'Start animation'}
          aria-pressed={isPlaying}
        >
          {isPlaying ? '⏸️ Stop' : '▶️ Play'}
        </button>
      </div>
    </div>
  );
}

export default DancingCat;
