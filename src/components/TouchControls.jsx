import { useState } from 'react';
import { audio } from '../game/audio';

function TouchButton({ ariaLabel, className, onPressChange, children }) {
  const [pressed, setPressed] = useState(false);

  const handlePress = (e) => {
    e.preventDefault();
    audio.unlock();
    setPressed(true);
    onPressChange(true);
  };

  const handleRelease = (e) => {
    e.preventDefault();
    setPressed(false);
    onPressChange(false);
  };

  return (
    <button
      aria-label={ariaLabel}
      onTouchStart={handlePress}
      onTouchEnd={handleRelease}
      onTouchCancel={handleRelease}
      onMouseDown={handlePress}
      onMouseUp={handleRelease}
      onMouseLeave={handleRelease}
      className={`touch-btn rounded-full flex items-center justify-center text-[#5e3830] ${className} ${
        pressed ? 'pressed' : ''
      }`}
    >
      {children}
    </button>
  );
}

export default function TouchControls({ visible, keysRef, isBubbleActive }) {
  const setKey = (name, value) => {
    keysRef.current[name] = value;
  };

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-3 sm:p-6 transition-opacity duration-500 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="pointer-events-auto flex items-center gap-3">
        <TouchButton
          ariaLabel="Roll Left"
          className="w-14 h-14 sm:w-16 sm:h-16"
          onPressChange={(v) => setKey('left', v)}
        >
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </TouchButton>

        <TouchButton
          ariaLabel="Roll Right"
          className="w-14 h-14 sm:w-16 sm:h-16"
          onPressChange={(v) => setKey('right', v)}
        >
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </TouchButton>
      </div>

      <div className="pointer-events-auto flex items-center gap-3">
        {isBubbleActive && (
          <TouchButton
            ariaLabel="Float Down"
            className="w-14 h-14 sm:w-16 sm:h-16"
            onPressChange={(v) => setKey('down', v)}
          >
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </TouchButton>
        )}

        <TouchButton
          ariaLabel={isBubbleActive ? 'Float Up' : 'Bounce'}
          className="w-16 h-16 sm:w-18 sm:h-18"
          onPressChange={(v) => setKey('jump', v)}
        >
          <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </TouchButton>
      </div>
    </div>
  );
}
