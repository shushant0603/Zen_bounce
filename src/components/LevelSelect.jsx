import { useEffect, useMemo, useRef, useState } from 'react';
import { audio } from '../game/audio';
import LivingBallAvatar from './LivingBallAvatar';

const DEFAULT_POSITIONS = [
  { x: 16, y: 62 },
  { x: 38, y: 42 },
  { x: 62, y: 54 },
  { x: 84, y: 38 },
];

// Dynamically connects level nodes with a smooth curved SVG path
function buildPath(levels) {
  if (levels.length < 2) return '';
  let d = `M ${levels[0].x} ${levels[0].y}`;
  for (let i = 0; i < levels.length - 1; i++) {
    const p0 = levels[i];
    const p1 = levels[i + 1];
    const mx = (p0.x + p1.x) / 2;
    d += ` C ${mx} ${p0.y}, ${mx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export default function LevelSelect({
  onBack = () => {},
  onPlayLevel = () => {},
  levels = [],
  currentLevelIndex = 0,
  completedIds = [],
  bgImage = '/Gemini_Generated_Image_864e5ccc4a887b74.png',
}) {
  const mappedLevels = useMemo(
    () =>
      levels.map((lvl, idx) => {
        const pos = DEFAULT_POSITIONS[idx] || { x: 18 + idx * 20, y: 50 };
        const isCompleted = completedIds.includes(lvl.id);
        const isCurrent = idx === currentLevelIndex;
        return {
          id: lvl.id,
          index: idx,
          name: lvl.name,
          rings: isCompleted ? lvl.rings.length : 0,
          totalRings: lvl.rings.length,
          stars: isCompleted ? 3 : 0,
          status: isCurrent ? 'current' : isCompleted ? 'completed' : 'unlocked',
          x: pos.x,
          y: pos.y,
        };
      }),
    [levels, completedIds, currentLevelIndex]
  );

  const initialLevel =
    mappedLevels.find((l) => l.status === 'current') || mappedLevels[0] || { id: 1, x: 16, y: 62 };

  const [selectedId, setSelectedId] = useState(initialLevel.id);
  const [ballPos, setBallPos] = useState({ x: initialLevel.x, y: initialLevel.y });
  const [ballScale, setBallScale] = useState({ sx: 1, sy: 1, rot: 0 });
  const [trail, setTrail] = useState([]);
  const [isJumping, setIsJumping] = useState(false);
  const ballPosRef = useRef({ x: initialLevel.x, y: initialLevel.y });
  const jumpRafRef = useRef(0);

  useEffect(() => {
    return () => {
      if (jumpRafRef.current) cancelAnimationFrame(jumpRafRef.current);
    };
  }, []);

  const handleSelectNode = (level) => {
    if (level.status === 'locked' || level.id === selectedId) return;

    audio.unlock();
    setSelectedId(level.id);

    if (jumpRafRef.current) cancelAnimationFrame(jumpRafRef.current);

    const startX = ballPosRef.current.x;
    const startY = ballPosRef.current.y;
    const targetX = level.x;
    const targetY = level.y;
    const dx = targetX - startX;
    const distance = Math.hypot(dx, targetY - startY);

    const prepMs = 85;
    const flightMs = Math.min(540, Math.max(360, distance * 8.5));
    const landMs = 240;
    const totalMs = prepMs + flightMs + landMs;
    const arcHeight = Math.min(28, Math.max(16, distance * 0.45));
    const startTime = performance.now();

    let lastTrailTime = 0;
    let bouncePlayed = false;
    let landPlayed = false;
    setIsJumping(true);

    const animateJump = (now) => {
      const elapsed = now - startTime;

      if (elapsed < prepMs) {
        // Phase 1: Takeoff anticipation squish
        const p = elapsed / prepMs;
        const squish = Math.sin(p * Math.PI * 0.5);
        setBallScale({ sx: 1 + 0.24 * squish, sy: 1 - 0.24 * squish, rot: 0 });
      } else if (elapsed < prepMs + flightMs) {
        // Phase 2: Parabolic flight with stretch & sparkle trail
        if (!bouncePlayed) {
          bouncePlayed = true;
          audio.playBounce(0.65);
        }
        const t = (elapsed - prepMs) / flightMs;
        const easedX = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const curX = startX + dx * easedX;
        const baseLineY = startY + (targetY - startY) * easedX;
        const curY = baseLineY - Math.sin(t * Math.PI) * arcHeight;

        const vyFactor = Math.abs(Math.cos(t * Math.PI));
        const sx = 1 - vyFactor * 0.14;
        const sy = 1 + vyFactor * 0.18;
        const tilt = Math.sign(dx) * Math.cos(t * Math.PI) * -10;

        ballPosRef.current = { x: curX, y: curY };
        setBallPos({ x: curX, y: curY });
        setBallScale({ sx, sy, rot: tilt });

        if (now - lastTrailTime > 32) {
          lastTrailTime = now;
          const id = `${now}-${Math.random()}`;
          setTrail((prev) => [
            ...prev.slice(-10),
            {
              id,
              x: curX + (Math.random() - 0.5) * 1.4,
              y: curY + (Math.random() - 0.5) * 1.4,
              size: 4 + Math.random() * 5,
            },
          ]);
        }
      } else if (elapsed < totalMs) {
        // Phase 3: Springy landing squash & recovery
        if (!landPlayed) {
          landPlayed = true;
          ballPosRef.current = { x: targetX, y: targetY };
          setBallPos({ x: targetX, y: targetY });
          audio.playRingNote(level.index);
          const burst = Array.from({ length: 6 }, (_, i) => ({
            id: `burst-${now}-${i}`,
            x: targetX + (Math.random() - 0.5) * 5,
            y: targetY + (Math.random() - 0.5) * 3,
            size: 5 + Math.random() * 5,
          }));
          setTrail((prev) => [...prev.slice(-6), ...burst]);
        }
        const lt = (elapsed - prepMs - flightMs) / landMs;
        const spring = Math.exp(-lt * 6) * Math.cos(lt * Math.PI * 2.5);
        setBallScale({
          sx: 1 + spring * 0.28,
          sy: 1 - spring * 0.28,
          rot: 0,
        });
      } else {
        ballPosRef.current = { x: targetX, y: targetY };
        setBallPos({ x: targetX, y: targetY });
        setBallScale({ sx: 1, sy: 1, rot: 0 });
        setIsJumping(false);
        setTimeout(() => setTrail([]), 260);
        return;
      }

      jumpRafRef.current = requestAnimationFrame(animateJump);
    };

    jumpRafRef.current = requestAnimationFrame(animateJump);
  };

  const selectedLevel = mappedLevels.find((l) => l.id === selectedId) || mappedLevels[0];
  const totalCollectedRings = mappedLevels.reduce((sum, l) => sum + (l.rings || 0), 0);
  const totalPossibleRings = mappedLevels.reduce((sum, l) => sum + (l.totalRings || 0), 0);
  const totalStars = mappedLevels.reduce((sum, l) => sum + (l.stars || 0), 0);
  const maxStars = mappedLevels.length * 3;

  const pathD = useMemo(() => buildPath(mappedLevels), [mappedLevels]);

  return (
    <div
      className="absolute inset-0 z-30 w-full h-full overflow-hidden select-none font-sans fade-in"
      style={
        bgImage
          ? { backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
          : { background: 'linear-gradient(180deg, #7e71a8 0%, #d4968f 38%, #f2c299 64%, #90a668 100%)' }
      }
    >
      {/* Fallback soft layered hills (only shown when no bgImage is passed) */}
      {!bgImage && (
        <>
          <div className="pointer-events-none absolute top-14 right-[26%] w-10 h-10 rounded-full shadow-[-8px_4px_0_0_#fff4d4] opacity-90" />
          <svg
            className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[46%]"
            viewBox="0 0 1440 400"
            preserveAspectRatio="none"
          >
            <path d="M0,180 C320,90 560,260 920,160 C1160,95 1320,150 1440,120 L1440,400 L0,400 Z" fill="#8ca36a" opacity="0.7" />
            <path d="M0,250 C360,180 680,320 1080,220 C1260,175 1370,210 1440,190 L1440,400 L0,400 Z" fill="#6d8c54" />
            <path d="M780,400 C880,310 1040,280 1200,250 C1310,230 1390,225 1440,225 L1440,400 Z" fill="#6da0b3" opacity="0.8" />
          </svg>
        </>
      )}

      {/* Subtle vignette so HUD pops cleanly */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/25" />

      {/* Top Header Bar */}
      <header className="relative z-20 flex items-center justify-between px-4 sm:px-8 pt-3 sm:pt-6">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#fdf0d5]/95 border-2 border-[#d49a5a] text-[#6b4226] font-bold text-xs sm:text-base shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <span className="text-lg leading-none">&#8249;</span>
          <span>BACK</span>
        </button>

        <h1 className="text-xl sm:text-4xl font-extrabold tracking-wider text-[#ffe9b3] drop-shadow-[0_3px_0_#7d4a26] uppercase">
          Select Level
        </h1>

        <div className="flex items-center gap-2.5 sm:gap-3 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#2f2336]/55 backdrop-blur-md border border-white/30 text-[#fff6dc] font-bold text-xs sm:text-sm shadow-md">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-[3px] border-[#ffd859] shadow-[0_0_6px_#ffd859]" />
            {totalCollectedRings} / {totalPossibleRings}
          </span>
          <span className="text-white/40">|</span>
          <span className="flex items-center gap-1">
            <span className="text-[#ffd859] text-sm sm:text-base">&#9733;</span>
            {totalStars} / {maxStars}
          </span>
        </div>
      </header>

      {/* Winding Path & Level Nodes */}
      <div className="relative w-full h-[calc(100%-125px)] sm:h-[calc(100%-150px)] mt-1 sm:mt-2">
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            d={pathD}
            fill="none"
            stroke="#fff7df"
            strokeWidth="0.65"
            strokeDasharray="1.8 1.8"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>

        {mappedLevels.map((level) => {
          const isSelected = level.id === selectedId;
          const isLocked = level.status === 'locked';
          const isCurrent = level.status === 'current';

          return (
            <div
              key={level.id}
              style={{ left: `${level.x}%`, top: `${level.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
            >
              {/* Stars for Completed Levels (hidden when selected so bouncing ball stays clear) */}
              {level.status === 'completed' && !isSelected && (
                <div className="absolute bottom-full mb-1.5 sm:mb-2 flex items-center gap-0.5 drop-shadow">
                  {[1, 2, 3].map((s) => (
                    <span
                      key={s}
                      className={`text-base sm:text-xl ${
                        s <= level.stars ? 'text-[#ffd84d]' : 'text-[#6e5d4f]/40'
                      }`}
                    >
                      &#9733;
                    </span>
                  ))}
                </div>
              )}

              {/* Callout Pill positioned cleanly ABOVE the bouncing ball */}
              {isSelected && !isJumping && (
                <div className="pointer-events-none fade-in absolute bottom-full mb-11 sm:mb-14 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-xl bg-[#fff7e4]/95 border border-[#e2b97f] shadow-md text-center whitespace-nowrap">
                  <div className="text-[9px] sm:text-[10px] font-extrabold tracking-wide text-[#704628]">
                    {isCurrent ? '• CURRENT •' : '• SELECTED •'}
                  </div>
                  <div className="text-[9px] sm:text-[10px] font-semibold text-[#8c6443]">
                    {level.rings} / {level.totalRings} Rings
                  </div>
                </div>
              )}

              {/* Level Stone Button */}
              <button
                onClick={() => handleSelectNode(level)}
                disabled={isLocked}
                className={`relative flex items-center justify-center w-14 h-9 sm:w-20 sm:h-12 rounded-full border-4 transition-all duration-200 ${
                  isLocked
                    ? 'bg-[#8d8a96]/85 border-[#6c6875] cursor-not-allowed opacity-90'
                    : isCurrent
                    ? 'bg-gradient-to-b from-[#ffe7b0] to-[#d9a45f] border-[#fff5d6] shadow-[0_0_20px_rgba(255,220,120,0.85)] cursor-pointer hover:scale-105'
                    : 'bg-gradient-to-b from-[#d8b37c] to-[#9b6c3e] border-[#f2d6a2] shadow-lg cursor-pointer hover:scale-105'
                } ${isSelected ? 'ring-4 ring-white/85 scale-105' : ''}`}
              >
                {isLocked ? (
                  <span className="text-lg sm:text-xl drop-shadow" aria-label="Locked">
                    🔒
                  </span>
                ) : (
                  <span className="text-base sm:text-2xl font-extrabold text-white drop-shadow-[0_2px_0_#59371b]">
                    {level.id}
                  </span>
                )}
              </button>

              {/* Level Title & Ring Count */}
              <div className="absolute top-full mt-1.5 sm:mt-2 text-center whitespace-nowrap">
                <div className="text-[10px] sm:text-sm font-bold text-[#fff8e7] drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.75)]">
                  {level.id}: {level.name}
                </div>
                <div className="text-[9px] sm:text-xs font-medium text-[#f2e8cf] drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
                  {isLocked
                    ? 'Locked'
                    : level.status === 'completed'
                    ? `✓ ${level.rings} / ${level.totalRings} Rings`
                    : `${level.totalRings} Rings`}
                </div>
              </div>
            </div>
          );
        })}

        {/* Golden-white sparkle trail during jump */}
        {trail.map((pt) => (
          <div
            key={pt.id}
            style={{
              left: `${pt.x}%`,
              top: `${pt.y}%`,
              width: `${pt.size}px`,
              height: `${pt.size}px`,
            }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-[180%] rounded-full bg-[#fff7d6] shadow-[0_0_8px_#ffe27a] opacity-80 animate-ping z-15"
          />
        ))}

        {/* Single Animated Living Red Ball that jumps smoothly between levels */}
        <div
          style={{
            left: `${ballPos.x}%`,
            top: `${ballPos.y}%`,
            transform: `translate(-50%, -125%) scale(${ballScale.sx}, ${ballScale.sy}) rotate(${ballScale.rot}deg)`,
          }}
          className="pointer-events-none absolute z-20"
        >
          <LivingBallAvatar
            isJumping={isJumping}
            className={`w-9 h-9 sm:w-12 sm:h-12 ${isJumping ? '' : 'float-slow'}`}
          />
        </div>
      </div>

      {/* Bottom Play CTA */}
      {selectedLevel && (
        <div className="absolute inset-x-0 bottom-3 sm:bottom-5 z-20 flex justify-center px-4">
          <button
            onClick={() => onPlayLevel(selectedLevel.index)}
            disabled={selectedLevel.status === 'locked'}
            className="flex items-center gap-2.5 sm:gap-3 px-6 py-2 sm:px-8 sm:py-3 rounded-2xl bg-gradient-to-b from-[#ffbd78] to-[#f08b49] border-2 border-[#fff0cf] shadow-[0_6px_20px_rgba(240,139,73,0.55)] text-white hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 cursor-pointer"
          >
            <span className="text-lg sm:text-2xl leading-none">&#9654;</span>
            <div className="text-left leading-tight">
              <div className="text-xs sm:text-lg font-extrabold tracking-wide">
                PLAY LEVEL {selectedLevel.id}:
              </div>
              <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#fff4dc]">
                {selectedLevel.name}
              </div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
