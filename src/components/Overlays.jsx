import { useState } from 'react';
import { GoldenRingIcon } from './Hud';

export function WelcomeOverlay({
  totalRingsCollected = 0,
  soundEnabled,
  onToggleSound,
  onStart,
  onOpenLevels,
  canInstall,
  onInstall,
  showManualHint,
  isIOS,
}) {
  const [comingSoonMsg, setComingSoonMsg] = useState('');

  const triggerComingSoon = (label) => {
    setComingSoonMsg(`${label} coming soon!`);
    setTimeout(() => setComingSoonMsg(''), 1800);
  };

  return (
    <div className="absolute inset-0 z-20 flex flex-col justify-between p-3 sm:p-6 bg-[#3b2029]/12 backdrop-blur-[1px] transition-opacity duration-500">
      {/* Top Bar: Ring Count Left + Utility Icons Right */}
      <div className="flex items-center justify-between w-full">
        <div className="glass-pill rounded-full px-3 py-1 sm:px-4 sm:py-1.5 flex items-center gap-1.5 sm:gap-2">
          <GoldenRingIcon className="w-5 h-5 sm:w-6 sm:h-6 drop-shadow" />
          <span className="text-sm sm:text-lg font-bold text-[#fff8eb] drop-shadow-[0_1px_3px_rgba(90,48,41,0.55)]">
            {totalRingsCollected}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {canInstall && (
            <button
              onClick={onInstall}
              title="Install App"
              className="glass-pill h-8 sm:h-10 px-3 rounded-full flex items-center gap-1.5 text-xs font-bold text-[#5a3029] hover:bg-white/65 active:scale-95 transition cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span className="hidden sm:inline">Install</span>
            </button>
          )}

          <button
            onClick={onToggleSound}
            aria-label="Toggle Sound"
            className="glass-pill w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#5e3830] hover:bg-white/65 active:scale-95 transition cursor-pointer"
          >
            {soundEnabled ? (
              <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fillOpacity="0.2" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
            ) : (
              <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" fillOpacity="0.2" />
                <line x1="22" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="22" y2="15" />
              </svg>
            )}
          </button>

          <button
            onClick={() => triggerComingSoon('Settings')}
            aria-label="Settings"
            className="glass-pill w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#5e3830] hover:bg-white/65 active:scale-95 transition cursor-pointer"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>

          <button
            onClick={() => triggerComingSoon('Achievements')}
            aria-label="Achievements"
            className="glass-pill w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#5e3830] hover:bg-white/65 active:scale-95 transition cursor-pointer"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
              <path d="M4 22h16" />
              <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
              <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
              <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Center Hero Title + Glassmorphic Menu Card */}
      <div className="flex flex-col items-center justify-center my-auto">
        <div className="text-center mb-2 sm:mb-4 select-none">
          <h1
            className="text-3xl sm:text-6xl font-bold tracking-wide leading-[0.95] text-[#fff2c6]"
            style={{
              textShadow: '0 3px 0 #c98f4b, 0 6px 18px rgba(105, 55, 35, 0.42)',
            }}
          >
            ZEN
            <br />
            BOUNCE
          </h1>
          <p
            className="mt-1 sm:mt-2 text-xs sm:text-base font-bold text-[#fffaf0] tracking-wide"
            style={{ textShadow: '0 1px 6px rgba(85, 42, 32, 0.55)' }}
          >
            A Relaxing Bouncing Adventure
          </p>
        </div>

        {/* Center Menu Card */}
        <div className="glass-pill float-slow rounded-3xl p-3 sm:p-4 w-[250px] sm:w-[300px] flex flex-col gap-2 sm:gap-2.5">
          {/* PLAY Button */}
          <button
            onClick={onStart}
            className="w-full py-2.5 sm:py-3.5 rounded-2xl font-bold text-white text-base sm:text-xl tracking-wider shadow-lg hover:brightness-105 active:scale-95 transition cursor-pointer flex items-center justify-center gap-2 border border-white/40"
            style={{
              background: 'linear-gradient(135deg, #ff9676 0%, #ef5946 100%)',
              boxShadow: '0 6px 18px rgba(235, 85, 65, 0.38)',
            }}
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" />
            </svg>
            <span>PLAY</span>
          </button>

          {/* 2-Column Row: LEVELS & BALL SKINS */}
          <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
            <button
              onClick={onOpenLevels}
              className="rounded-2xl py-2 sm:py-3 px-2 bg-white/55 hover:bg-white/80 active:scale-95 transition cursor-pointer flex flex-col items-center justify-center gap-1 border border-white/65 shadow-sm"
            >
              {/* Cute Signpost Icon */}
              <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 32 32" fill="none">
                <rect x="14.5" y="6" width="3" height="22" rx="1.5" fill="#8b5e3c" />
                <path d="M6 8h15l3 3.5-3 3.5H6a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" fill="#b87e52" />
                <path d="M26 16H11l-3 3 3 3h15a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1z" fill="#9c673f" />
              </svg>
              <span className="text-[10px] sm:text-xs font-bold tracking-wide text-[#5a3029]">
                LEVELS
              </span>
            </button>

            <button
              onClick={() => triggerComingSoon('Ball Skins')}
              className="rounded-2xl py-2 sm:py-3 px-2 bg-white/55 hover:bg-white/80 active:scale-95 transition cursor-pointer flex flex-col items-center justify-center gap-1 border border-white/65 shadow-sm"
            >
              {/* Cute Rainbow Smiling Ball Icon */}
              <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 32 32" fill="none">
                <defs>
                  <linearGradient id="rainbowSkin" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ff8a8a" />
                    <stop offset="35%" stopColor="#ffd77a" />
                    <stop offset="70%" stopColor="#8ce6b0" />
                    <stop offset="100%" stopColor="#8ec5fc" />
                  </linearGradient>
                </defs>
                <circle cx="16" cy="16" r="12" fill="url(#rainbowSkin)" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" />
                <circle cx="12" cy="15" r="1.4" fill="#3d1514" />
                <circle cx="20" cy="15" r="1.4" fill="#3d1514" />
                <path d="M13.5 18.5a2.8 2.8 0 0 0 5 0" stroke="#3d1514" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <span className="text-[10px] sm:text-xs font-bold tracking-wide text-[#5a3029]">
                BALL SKINS
              </span>
            </button>
          </div>

          {/* HOW TO PLAY Button */}
          <button
            onClick={() => triggerComingSoon('How to Play')}
            className="w-full py-1.5 sm:py-2 rounded-full bg-white/55 hover:bg-white/80 active:scale-95 transition cursor-pointer flex items-center justify-center gap-1.5 border border-white/65 shadow-sm"
          >
            <span className="w-4 h-4 rounded bg-[#d9a66c]/50 text-[#5a3029] text-[10px] font-bold flex items-center justify-center">
              ?
            </span>
            <span className="text-[10px] sm:text-xs font-bold tracking-wider text-[#5a3029]">
              HOW TO PLAY
            </span>
          </button>

          {comingSoonMsg && (
            <div className="text-center text-[11px] font-bold text-[#6e4238] fade-in">
              {comingSoonMsg}
            </div>
          )}

          {canInstall && showManualHint && (
            <div className="rounded-xl bg-white/75 px-3 py-1.5 text-[10px] font-semibold text-[#5a3029] text-center leading-snug">
              {isIOS
                ? 'Safari mein Share (↑) dabakar "Add to Home Screen" chunein.'
                : 'Browser menu (⋮) mein "Install App" chunein.'}
            </div>
          )}
        </div>
      </div>

      {/* Footer Caption */}
      <div
        className="text-center text-[10px] sm:text-xs font-semibold text-[#fff8ee]/90 tracking-wide"
        style={{ textShadow: '0 1px 4px rgba(70, 35, 28, 0.55)' }}
      >
        Tap to begin your journey &bull; Made for relaxation
      </div>
    </div>
  );
}

export function PauseOverlay({ onResume, onRestart, onOpenLevels }) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#4d2f3b]/25 backdrop-blur-[3px]">
      <div className="glass-pill fade-in rounded-3xl px-9 py-8 flex flex-col items-center text-center max-w-xs w-full mx-4">
        <h2 className="text-2xl font-bold text-[#5a3029]">Paused</h2>
        <p className="mt-1 text-sm text-[#75453b]/85">Take a gentle breath.</p>
        <div className="mt-6 flex flex-col gap-2.5 w-full">
          <button
            onClick={onResume}
            className="w-full py-2.5 rounded-full font-bold text-white shadow-md hover:brightness-105 active:scale-95 transition cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #e85545 0%, #cf362f 100%)' }}
          >
            Resume
          </button>
          <button
            onClick={onRestart}
            className="w-full py-2.5 rounded-full font-bold text-[#5a3029] bg-white/55 hover:bg-white/75 active:scale-95 transition cursor-pointer"
          >
            Reset Level
          </button>
          <button
            onClick={onOpenLevels}
            className="w-full py-2.5 rounded-full font-bold text-[#5a3029] bg-white/40 hover:bg-white/70 active:scale-95 transition cursor-pointer"
          >
            Choose Level
          </button>
        </div>
      </div>
    </div>
  );
}

export function CompleteOverlay({ level, hasNextLevel, onNextLevel, onPlayAgain, onOpenLevels }) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#3d2534]/25 backdrop-blur-[4px]">
      <div className="glass-pill fade-in rounded-3xl px-9 py-10 sm:px-12 flex flex-col items-center text-center max-w-md mx-4">
        <div className="mb-3">
          <svg className="w-14 h-14 mx-auto drop-shadow-md" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="24" fill="rgba(255,220,115,0.28)" />
            <ellipse cx="32" cy="32" rx="14" ry="18" stroke="#F6C84C" strokeWidth="5.5" />
            <ellipse
              cx="32"
              cy="32"
              rx="14"
              ry="18"
              stroke="#FFF9D6"
              strokeWidth="1.8"
              strokeDasharray="10 22"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-[#5a3029]">{level.name} Complete!</h2>
        <p className="mt-2 text-sm sm:text-base text-[#75453b]/90">{level.completionText}</p>

        <div className="mt-6 flex flex-col sm:flex-row gap-2.5 w-full justify-center">
          {hasNextLevel && (
            <button
              onClick={onNextLevel}
              className="px-8 py-3 rounded-full font-bold text-white text-base tracking-wide shadow-lg hover:brightness-105 active:scale-95 transition cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #e85545 0%, #cf362f 100%)' }}
            >
              Next Level
            </button>
          )}
          <button
            onClick={onPlayAgain}
            className="px-7 py-3 rounded-full font-bold text-white text-base tracking-wide shadow-lg hover:brightness-105 active:scale-95 transition cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #f0b93c 0%, #d48c1c 100%)' }}
          >
            Play Again
          </button>
        </div>

        <button
          onClick={onOpenLevels}
          className="mt-3 text-xs font-bold text-[#6e4238]/80 hover:text-[#5a3029] underline underline-offset-4 cursor-pointer"
        >
          Browse All Levels
        </button>
      </div>
    </div>
  );
}

export function GameOverOverlay({ level, reason, onRetry, onOpenLevels }) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#28364a]/30 backdrop-blur-[4px]">
      <div className="glass-pill fade-in rounded-3xl px-8 py-8 sm:px-12 sm:py-9 flex flex-col items-center text-center max-w-sm mx-4">
        <div
          className="w-16 h-16 rounded-full mb-3 shadow-lg flex items-center justify-center"
          style={{ background: 'radial-gradient(circle at 32% 30%, #ff9b8f 0%, #e63935 45%, #9e1b1e 100%)' }}
        >
          <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
            <ellipse cx="16.5" cy="39" rx="5" ry="2.8" fill="rgba(180, 225, 255, 0.55)" />
            <ellipse cx="47.5" cy="39" rx="5" ry="2.8" fill="rgba(180, 225, 255, 0.55)" />
            <ellipse cx="22.5" cy="30" rx="5.2" ry="6.2" fill="#fffdf9" />
            <circle cx="22.5" cy="29.5" r="1.8" fill="#2d1212" />
            <ellipse cx="41.5" cy="30" rx="5.2" ry="6.2" fill="#fffdf9" />
            <circle cx="41.5" cy="29.5" r="1.8" fill="#2d1212" />
            <path
              d="M25 42 Q28.5 39 32 42 T39 42"
              stroke="#3d1514"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-[#5a3029]">Game Over</h2>
        <p className="mt-1.5 text-sm text-[#75453b]/90">
          {reason === 'obstacle'
            ? `Bumped into a patrolling guardian in ${level.name}!`
            : `Too long in the water on ${level.name}! Jump out within 5 seconds.`}
        </p>

        <div className="mt-6 flex flex-col gap-2.5 w-full">
          <button
            onClick={onRetry}
            className="w-full py-3 rounded-full font-bold text-white text-base tracking-wide shadow-lg hover:brightness-105 active:scale-95 transition cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #e85545 0%, #cf362f 100%)' }}
          >
            Try Again
          </button>
          <button
            onClick={onOpenLevels}
            className="w-full py-2.5 rounded-full font-bold text-sm text-[#5a3029] bg-white/55 hover:bg-white/75 active:scale-95 transition cursor-pointer"
          >
            Choose Level
          </button>
        </div>
      </div>
    </div>
  );
}
