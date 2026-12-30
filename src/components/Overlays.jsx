export function WelcomeOverlay({
  level,
  onStart,
  onOpenLevels,
  canInstall,
  onInstall,
  showManualHint,
  isIOS,
}) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#4d2f3b]/20 backdrop-blur-[3px] transition-opacity duration-500">
      <div className="glass-pill float-slow rounded-3xl px-6 py-5 sm:px-12 sm:py-10 flex flex-col items-center text-center max-w-sm mx-4">
        <div
          className="relative w-16 h-16 rounded-full mb-4 shadow-lg flex items-center justify-center"
          style={{ background: 'radial-gradient(circle at 32% 30%, #ff9b8f 0%, #e63935 45%, #9e1b1e 100%)' }}
        >
          <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
            {/* Specular highlight */}
            <ellipse
              cx="21"
              cy="19"
              rx="8.5"
              ry="4.8"
              transform="rotate(-32 21 19)"
              fill="rgba(255, 255, 255, 0.52)"
            />
            {/* Rosy blush cheeks */}
            <ellipse cx="16.5" cy="38.5" rx="5" ry="2.8" fill="rgba(255, 182, 193, 0.55)" />
            <ellipse cx="47.5" cy="38.5" rx="5" ry="2.8" fill="rgba(255, 182, 193, 0.55)" />
            {/* Cute eyes with subtle natural blink */}
            <g className="ball-avatar-eyes">
              <ellipse cx="22.5" cy="31" rx="4.8" ry="5.8" fill="#fffdf9" />
              <circle cx="22.5" cy="31.5" r="2.8" fill="#2d1212" />
              <circle cx="21.3" cy="30" r="1.1" fill="rgba(255, 255, 255, 0.92)" />

              <ellipse cx="41.5" cy="31" rx="4.8" ry="5.8" fill="#fffdf9" />
              <circle cx="41.5" cy="31.5" r="2.8" fill="#2d1212" />
              <circle cx="40.3" cy="30" r="1.1" fill="rgba(255, 255, 255, 0.92)" />
            </g>
          </svg>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#5a3029]">Zen Bounce</h1>
        <p className="mt-1.5 text-sm sm:text-base font-medium text-[#75453b]/90">{level.subtitle}</p>
        <p className="mt-3 text-xs sm:text-sm text-[#7a4f44]/85 leading-relaxed">
          {level.description}
          <br />
          No timers. No spikes. Just peace.
        </p>

        <div className="mt-5 sm:mt-6 flex flex-col gap-2 w-full">
          <button
            onClick={onStart}
            className="px-8 py-3 rounded-full font-bold text-white text-base tracking-wide shadow-lg hover:brightness-105 active:scale-95 transition cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #e85545 0%, #cf362f 100%)' }}
          >
            Start Playing
          </button>
          <button
            onClick={onOpenLevels}
            className="px-6 py-2 rounded-full font-bold text-sm text-[#5a3029] bg-white/50 hover:bg-white/75 active:scale-95 transition cursor-pointer"
          >
            Choose Level
          </button>
          {canInstall && (
            <button
              onClick={onInstall}
              className="px-6 py-2 rounded-full font-bold text-xs text-[#5a3029] bg-white/40 hover:bg-white/70 active:scale-95 transition cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Install App
            </button>
          )}
          {canInstall && showManualHint && (
            <div className="mt-1 rounded-2xl bg-white/65 px-3.5 py-2 text-[11px] font-semibold text-[#5a3029] leading-snug shadow-sm">
              {isIOS
                ? 'Safari mein Share button (↑) dabakar "Add to Home Screen" chunein.'
                : 'Browser menu (⋮) mein "Install App" / "Add to Home screen" chunein (HTTPS ya localhost par auto-popup aata hai).'}
            </div>
          )}
        </div>

        <div className="mt-4 text-[11px] font-semibold text-[#7a4f44]/70 tracking-wide">
          Arrow Keys / WASD &bull; Space to Bounce
        </div>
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

export function GameOverOverlay({ level, onRetry, onOpenLevels }) {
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
            {/* Panicked X / wide eyes */}
            <ellipse cx="22.5" cy="30" rx="5.2" ry="6.2" fill="#fffdf9" />
            <circle cx="22.5" cy="29.5" r="1.8" fill="#2d1212" />
            <ellipse cx="41.5" cy="30" rx="5.2" ry="6.2" fill="#fffdf9" />
            <circle cx="41.5" cy="29.5" r="1.8" fill="#2d1212" />
            {/* Wavy scared mouth */}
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
          Too long in the water on {level.name}! Jump out within 5 seconds.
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

export function LevelSelectOverlay({
  levels,
  currentLevelIndex,
  completedIds,
  onSelectLevel,
  onClose,
}) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#3d2534]/30 backdrop-blur-[4px]">
      <div className="glass-pill fade-in rounded-3xl px-6 py-5 sm:px-8 sm:py-8 flex flex-col items-center text-center max-w-lg w-[92%] max-h-[90%] overflow-y-auto mx-4">
        <div className="w-full flex items-center justify-between mb-4">
          <div className="w-8" />
          <h2 className="text-2xl font-bold text-[#5a3029]">Select Level</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full bg-white/50 hover:bg-white/80 flex items-center justify-center text-[#5a3029] font-bold transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          {levels.map((lvl, idx) => {
            const isCurrent = idx === currentLevelIndex;
            const isCompleted = completedIds.includes(lvl.id);

            return (
              <button
                key={lvl.id}
                onClick={() => onSelectLevel(idx)}
                className={`group relative rounded-2xl p-3.5 text-left transition active:scale-[0.98] cursor-pointer border ${
                  isCurrent
                    ? 'bg-white/75 border-[#e85545]/60 shadow-md'
                    : 'bg-white/45 hover:bg-white/70 border-white/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl shrink-0 shadow-inner border border-white/50"
                    style={{ background: lvl.theme.previewGradient }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#7a4f44]/75">
                        Level {lvl.id}
                      </span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#f5c23b]/30 text-[#7d5207]">
                          ✓ Clear
                        </span>
                      )}
                    </div>
                    <div className="font-bold text-sm sm:text-base text-[#5a3029] truncate">
                      {lvl.name}
                    </div>
                    <div className="text-xs font-semibold text-[#75453b]/80">
                      {lvl.rings.length} Golden Rings
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
