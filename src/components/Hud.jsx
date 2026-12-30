import { useState } from 'react';

export function GoldenRingIcon({ className = 'w-5 h-5 sm:w-7 sm:h-7 drop-shadow' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none">
      <defs>
        <linearGradient id="ringHudGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="45%" stopColor="#F7C948" />
          <stop offset="100%" stopColor="#C98A18" />
        </linearGradient>
      </defs>
      <ellipse cx="16" cy="16" rx="9" ry="11.5" stroke="url(#ringHudGrad)" strokeWidth="4.2" />
      <ellipse
        cx="16"
        cy="16"
        rx="9"
        ry="11.5"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth="1"
        strokeDasharray="6 14"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Hud({
  visible,
  collectedCount,
  totalRings,
  bubbleTimeLeft,
  waterTimeLeft,
  levelSubtitle,
  subtitleColor,
  soundEnabled,
  isPaused,
  isFullscreen,
  canFullscreen,
  onToggleSound,
  onTogglePause,
  onToggleFullscreen,
  onOpenLevels,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAction = (fn) => {
    setMenuOpen(false);
    fn();
  };

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between p-2.5 sm:p-5 transition-opacity duration-500 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Left spacer for symmetry */}
      <div className="w-12 sm:w-44" />

      {/* Top Center: Golden Ring Counter, Bubble Timer & Subtitle */}
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center gap-2">
          <div className="glass-pill rounded-full px-3.5 py-1 sm:px-5 sm:py-1.5 flex items-center gap-2 sm:gap-2.5">
            <GoldenRingIcon />
            <span className="text-sm sm:text-xl font-bold tracking-wide text-[#5e3830]">
              {collectedCount} / {totalRings}
            </span>
          </div>
          {bubbleTimeLeft > 0 && (
            <div className="glass-pill fade-in rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 flex items-center gap-1.5 text-[#365f6e]">
              <span className="w-3.5 h-3.5 rounded-full border-2 border-white bg-cyan-200/60 shadow-inner" />
              <span className="text-xs sm:text-sm font-bold">{bubbleTimeLeft}s</span>
            </div>
          )}
          {waterTimeLeft > 0 && (
            <div className="glass-pill fade-in rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 flex items-center gap-1.5 text-[#b4302c]">
              <span className="w-3 h-3 rounded-full bg-sky-400/80 border border-white/80 animate-pulse" />
              <span className="text-xs sm:text-sm font-bold">{waterTimeLeft}s</span>
            </div>
          )}
        </div>
        <div
          className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm font-semibold tracking-wider drop-shadow-[0_1px_4px_rgba(255,245,235,0.85)]"
          style={{ color: subtitleColor }}
        >
          {levelSubtitle}
        </div>
      </div>

      {/* Top Right: Desktop Buttons + Mobile Hamburger Menu */}
      <div className="pointer-events-auto relative flex items-center justify-end w-12 sm:w-44">
        {/* Desktop action buttons */}
        <div className="hud-desktop-actions items-center justify-end gap-2.5">
          {canFullscreen && (
            <button
              onClick={onToggleFullscreen}
              aria-label="Toggle Fullscreen"
              title="Fullscreen"
              className="glass-pill w-11 h-11 rounded-full flex items-center justify-center text-[#5e3830] hover:bg-white/60 active:scale-95 transition cursor-pointer"
            >
              {isFullscreen ? (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="4 14 10 14 10 20" />
                  <polyline points="20 10 14 10 14 4" />
                  <line x1="14" y1="10" x2="21" y2="3" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              )}
            </button>
          )}

          <button
            onClick={onOpenLevels}
            aria-label="Choose Level"
            title="Levels"
            className="glass-pill w-11 h-11 rounded-full flex items-center justify-center text-[#5e3830] hover:bg-white/60 active:scale-95 transition cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
              <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
              <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
              <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" />
            </svg>
          </button>

          <button
            onClick={onToggleSound}
            aria-label="Toggle Sound"
            className="glass-pill w-11 h-11 rounded-full flex items-center justify-center text-[#5e3830] hover:bg-white/60 active:scale-95 transition cursor-pointer"
          >
            {soundEnabled ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fillOpacity="0.2" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fillOpacity="0.2" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
          </button>

          <button
            onClick={onTogglePause}
            aria-label="Pause or Resume"
            className="glass-pill w-11 h-11 rounded-full flex items-center justify-center text-[#5e3830] hover:bg-white/60 active:scale-95 transition cursor-pointer"
          >
            {isPaused ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4.5" height="16" rx="1.8" />
                <rect x="13.5" y="4" width="4.5" height="16" rx="1.8" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile 3-line Hamburger Menu */}
        <div className="hud-mobile-menu relative flex-col items-end">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Menu"
            className="glass-pill w-10 h-10 rounded-full flex items-center justify-center text-[#5e3830] hover:bg-white/60 active:scale-95 transition cursor-pointer"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>

          {menuOpen && (
            <div className="glass-pill fade-in absolute right-0 top-12 rounded-2xl p-2 flex flex-col gap-1.5 min-w-[148px]">
              <button
                onClick={() => handleAction(onOpenLevels)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#5e3830] bg-white/40 hover:bg-white/75 active:scale-95 transition cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
                  <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
                  <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
                  <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" />
                </svg>
                <span>Levels</span>
              </button>

              <button
                onClick={() => handleAction(onToggleSound)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#5e3830] bg-white/40 hover:bg-white/75 active:scale-95 transition cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fillOpacity="0.2" />
                  {soundEnabled ? (
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  ) : (
                    <>
                      <line x1="22" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="22" y2="15" />
                    </>
                  )}
                </svg>
                <span>{soundEnabled ? 'Sound: On' : 'Sound: Off'}</span>
              </button>

              <button
                onClick={() => handleAction(onTogglePause)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#5e3830] bg-white/40 hover:bg-white/75 active:scale-95 transition cursor-pointer"
              >
                {isPaused ? (
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4.5" height="16" rx="1.8" />
                    <rect x="13.5" y="4" width="4.5" height="16" rx="1.8" />
                  </svg>
                )}
                <span>{isPaused ? 'Resume' : 'Pause'}</span>
              </button>

              {canFullscreen && (
                <button
                  onClick={() => handleAction(onToggleFullscreen)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[#5e3830] bg-white/40 hover:bg-white/75 active:scale-95 transition cursor-pointer"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                  <span>{isFullscreen ? 'Exit Full' : 'Fullscreen'}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
