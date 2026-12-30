import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // Preload menu/level-select background during the 5s splash screen
    const bgPreload = new Image();
    bgPreload.src = '/sunset-bg.jpg';

    const duration = 5200; // 5.2s smooth 0 -> 100 animation
    const start = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFadingOut(true);
        setTimeout(() => {
          onComplete();
        }, 450);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div
      className={`absolute inset-0 z-40 flex flex-col items-center justify-end pb-8 sm:pb-12 transition-opacity duration-500 bg-gradient-to-b from-[#c89bc9] via-[#f0a7b8] to-[#fae6b8] ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Full-bleed splash artwork */}
      <img
        src="/main.jpg"
        alt="Zen Bounce"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Subtle bottom vignette for crisp bar readability */}
      <div
        className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(45, 22, 28, 0.45), transparent)' }}
      />

      {/* Cozy glassmorphic 0..100 loading bar */}
      <div className="relative z-10 glass-pill rounded-2xl px-6 py-3.5 sm:px-8 sm:py-4 w-[82%] max-w-sm flex flex-col items-center gap-2">
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-bold text-[#5a3029]">
          <span>Entering Sunset Meadow...</span>
          <span className="tabular-nums">{progress}%</span>
        </div>

        <div className="w-full h-2.5 sm:h-3 rounded-full bg-white/55 overflow-hidden p-0.5 shadow-inner">
          <div
            className="h-full rounded-full transition-[width] duration-75"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #e85545 0%, #f5c23b 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
