import { useState } from 'react';
import LivingBallAvatar from './LivingBallAvatar';

export default function HomeMenu({
  bgImage = '/sunset-bg.jpg',
  totalRings = 0,
  isMuted = false,
  canInstall = false,
  showManualHint = false,
  isIOS = false,
  onPlay = () => {},
  onOpenLevels = () => {},
  onInstall = () => {},
  onToggleMute = () => {},
}) {
  const [comingSoonMsg, setComingSoonMsg] = useState('');

  const triggerComingSoon = (label) => {
    setComingSoonMsg(`${label} coming soon!`);
    setTimeout(() => setComingSoonMsg(''), 1800);
  };

  return (
    <div
      className="absolute inset-0 z-20 w-full h-full overflow-hidden select-none font-sans fade-in"
      style={
        bgImage
          ? { backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
          : { background: 'linear-gradient(180deg, #7e71a8 0%, #d4968f 38%, #f2c299 64%, #90a668 100%)' }
      }
    >
      {/* Subtle warm vignette so title & glass card pop nicely */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2f2036]/20 via-transparent to-[#241a14]/30" />

      {/* Top Header Bar */}
      <header className="relative z-20 flex items-center justify-between px-4 sm:px-8 pt-3 sm:pt-6">
        {/* Left: Golden Ring Counter */}
        <div className="flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#2f2336]/45 backdrop-blur-md border border-white/35 text-[#fff6dc] font-extrabold text-xs sm:text-base shadow-md">
          <span className="inline-block w-4 h-4 sm:w-5 sm:h-5 rounded-full border-[3px] sm:border-[3.5px] border-[#ffd859] shadow-[0_0_8px_#ffd859]" />
          <span>{totalRings}</span>
        </div>

        {/* Right: Install + Audio + Settings + Trophy */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {canInstall && (
            <button
              onClick={onInstall}
              className="flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#fff5e4]/85 backdrop-blur-md border border-white/60 text-[#5c3d24] font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              <span>&#8595;</span>
              <span>Install</span>
            </button>
          )}

          <button
            onClick={onToggleMute}
            aria-label="Toggle Sound"
            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-[#fff5e4]/80 backdrop-blur-md border border-white/60 text-[#5c3d24] shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer text-sm sm:text-base"
          >
            {isMuted ? '🔇' : '🔊'}
          </button>

          <button
            onClick={() => triggerComingSoon('Settings')}
            aria-label="Settings"
            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-[#fff5e4]/80 backdrop-blur-md border border-white/60 text-[#5c3d24] shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer text-sm sm:text-base"
          >
            ⚙️
          </button>

          <button
            onClick={() => triggerComingSoon('Achievements')}
            aria-label="Achievements"
            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-[#fff5e4]/80 backdrop-blur-md border border-white/60 text-[#5c3d24] shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer text-sm sm:text-base"
          >
            🏆
          </button>
        </div>
      </header>

      {/* Cute Living Red Ball gently bouncing on the left meadow */}
      <div className="pointer-events-none absolute left-[12%] sm:left-[20%] bottom-[24%] sm:bottom-[28%] z-10 flex flex-col items-center">
        {/* Soft floating music note */}
        <span className="text-[#fff3cc] text-sm font-bold opacity-85 -mb-1 ml-12 animate-pulse">
          ♪
        </span>
        {/* Bouncing Living Ball */}
        <div style={{ animation: 'zenBounce 2.2s ease-in-out infinite' }}>
          <LivingBallAvatar className="w-12 h-12 sm:w-16 sm:h-16" />
        </div>
        {/* Ground Shadow */}
        <div className="mt-1 w-10 sm:w-14 h-2 rounded-full bg-black/30 blur-[2px]" />
      </div>

      {/* Center Title & Frosted Glass Menu Card */}
      <main className="relative z-20 flex flex-col items-center justify-center h-[calc(100%-86px)] sm:h-[calc(100%-110px)] px-4">
        {/* Game Title */}
        <div className="text-center mb-2.5 sm:mb-5">
          <h1 className="text-3xl sm:text-6xl font-black leading-[0.95] tracking-wide text-[#ffebb3] drop-shadow-[0_4px_0_#7d4a26] uppercase">
            ZEN
            <br />
            BOUNCE
          </h1>
          <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-sm font-semibold text-[#fff7e2] drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.65)]">
            A Relaxing Bouncing Adventure
          </p>
        </div>

        {/* Frosted Glass Action Card */}
        <div className="w-full max-w-[265px] sm:max-w-[330px] p-3 sm:p-4 rounded-3xl bg-[#fff8ea]/35 backdrop-blur-md border border-white/55 shadow-[0_12px_36px_rgba(60,35,20,0.28)] flex flex-col gap-2 sm:gap-3">
          {/* Primary PLAY Button */}
          <button
            onClick={onPlay}
            className="w-full py-2.5 sm:py-3.5 rounded-2xl bg-gradient-to-b from-[#ff966b] to-[#ef6346] border-2 border-[#ffe6c7] shadow-[0_5px_18px_rgba(239,99,70,0.5)] text-white font-black text-base sm:text-xl tracking-wider flex items-center justify-center gap-2 sm:gap-2.5 hover:scale-[1.03] active:scale-95 transition-transform cursor-pointer"
          >
            <span className="text-lg sm:text-2xl leading-none">&#9654;</span>
            <span>PLAY</span>
          </button>

          {/* Secondary Row: LEVELS & BALL SKINS */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <button
              onClick={onOpenLevels}
              className="py-2 sm:py-3 px-2 rounded-2xl bg-[#fff8eb]/85 border border-white/75 shadow-sm flex flex-col items-center justify-center gap-0.5 sm:gap-1 text-[#5c3d24] font-extrabold text-[11px] sm:text-sm hover:scale-[1.03] active:scale-95 transition-transform cursor-pointer"
            >
              <span className="text-base sm:text-xl">🪵</span>
              <span>LEVELS</span>
            </button>

            <button
              onClick={() => triggerComingSoon('Ball Skins')}
              className="py-2 sm:py-3 px-2 rounded-2xl bg-[#fff8eb]/85 border border-white/75 shadow-sm flex flex-col items-center justify-center gap-0.5 sm:gap-1 text-[#5c3d24] font-extrabold text-[11px] sm:text-sm hover:scale-[1.03] active:scale-95 transition-transform cursor-pointer"
            >
              <span className="text-base sm:text-xl">🎨</span>
              <span>BALL SKINS</span>
            </button>
          </div>

          {/* HOW TO PLAY Button */}
          <button
            onClick={() => triggerComingSoon('How to Play')}
            className="w-full py-1.5 sm:py-2.5 rounded-xl bg-[#fff8eb]/80 border border-white/70 shadow-sm flex items-center justify-center gap-2 text-[#5c3d24] font-bold text-[11px] sm:text-sm hover:scale-[1.02] active:scale-95 transition-transform cursor-pointer"
          >
            <span>📖</span>
            <span>HOW TO PLAY</span>
          </button>

          {comingSoonMsg && (
            <div className="text-center text-[11px] font-bold text-[#fff8ee] drop-shadow fade-in">
              {comingSoonMsg}
            </div>
          )}

          {canInstall && showManualHint && (
            <div className="rounded-xl bg-[#fff8eb]/90 px-3 py-1.5 text-[10px] font-semibold text-[#5c3d24] text-center leading-snug">
              {isIOS
                ? 'Safari mein Share (↑) dabakar "Add to Home Screen" chunein.'
                : 'Browser menu (⋮) mein "Install App" chunein.'}
            </div>
          )}
        </div>
      </main>

      {/* Bottom Tagline */}
      <footer className="pointer-events-none absolute inset-x-0 bottom-2 sm:bottom-3 z-20 text-center">
        <p className="text-[10px] sm:text-xs font-medium text-[#fff6e0]/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
          Tap to begin your journey &bull; Made for relaxation
        </p>
      </footer>

      {/* Custom Smooth Bounce Animation */}
      <style>{`
        @keyframes zenBounce {
          0%, 100% { transform: translateY(0) scale(1, 1); }
          15% { transform: translateY(3px) scale(1.08, 0.92); }
          50% { transform: translateY(-28px) scale(0.95, 1.06); }
          85% { transform: translateY(2px) scale(1.06, 0.94); }
        }
      `}</style>
    </div>
  );
}
