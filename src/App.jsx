import { useCallback, useEffect, useRef, useState } from 'react';
import GameCanvas from './components/GameCanvas';
import HomeMenu from './components/HomeMenu';
import Hud from './components/Hud';
import LoadingScreen from './components/LoadingScreen';
import LevelSelect from './components/LevelSelect';
import {
  CompleteOverlay,
  GameOverOverlay,
  PauseOverlay,
} from './components/Overlays';
import TouchControls from './components/TouchControls';
import { audio } from './game/audio';
import { LEVELS } from './game/levels';
import { usePwaInstall } from './hooks/usePwaInstall';

const STORAGE_KEY = 'zen_bounce_completed_levels';

export default function App() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [gameState, setGameState] = useState('welcome'); // 'welcome' | 'playing' | 'paused' | 'complete'
  const [showLevelSelect, setShowLevelSelect] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [bubbleTimeLeft, setBubbleTimeLeft] = useState(0);
  const [waterTimeLeft, setWaterTimeLeft] = useState(0);
  const [gameOverReason, setGameOverReason] = useState('water');
  const [ringProgress, setRingProgress] = useState({ collected: 0, total: LEVELS[0].rings.length });
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const keysRef = useRef({ left: false, right: false, jump: false, down: false });
  const { canInstall, isIOS, showManualHint, promptInstall } = usePwaInstall();
  const currentLevel = LEVELS[levelIndex];
  const canFullscreen =
    typeof document !== 'undefined' &&
    Boolean(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement || document.webkitFullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  const enterImmersiveLandscape = async () => {
    try {
      const el = document.documentElement;
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (el.requestFullscreen) {
          await el.requestFullscreen({ navigationUI: 'hide' });
        } else if (el.webkitRequestFullscreen) {
          el.webkitRequestFullscreen();
        }
      }
    } catch {
      // ignore fullscreen rejection
    }

    try {
      if (window.screen?.orientation?.lock) {
        await window.screen.orientation.lock('landscape');
      }
    } catch {
      // ignore orientation lock rejection (e.g. iOS Safari)
    }
  };

  const handleToggleFullscreen = async () => {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } catch {
        // ignore
      }
    } else {
      await enterImmersiveLandscape();
    }
  };

  // Global keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['ArrowLeft', 'KeyA'].includes(e.code)) keysRef.current.left = true;
      if (['ArrowRight', 'KeyD'].includes(e.code)) keysRef.current.right = true;
      if (['ArrowUp', 'KeyW', 'Space'].includes(e.code)) {
        keysRef.current.jump = true;
        e.preventDefault();
      }
      if (['ArrowDown', 'KeyS'].includes(e.code)) {
        keysRef.current.down = true;
        e.preventDefault();
      }
      if (e.code === 'Escape') {
        if (showLevelSelect) {
          setShowLevelSelect(false);
        } else if (gameState === 'playing') {
          setGameState('paused');
        } else if (gameState === 'paused') {
          setGameState('playing');
        }
      }
    };

    const handleKeyUp = (e) => {
      if (['ArrowLeft', 'KeyA'].includes(e.code)) keysRef.current.left = false;
      if (['ArrowRight', 'KeyD'].includes(e.code)) keysRef.current.right = false;
      if (['ArrowUp', 'KeyW', 'Space'].includes(e.code)) keysRef.current.jump = false;
      if (['ArrowDown', 'KeyS'].includes(e.code)) keysRef.current.down = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, showLevelSelect]);

  const handleRingCountChange = useCallback((collected, total) => {
    setRingProgress({ collected, total });
  }, []);

  const handleBubbleTimerChange = useCallback((secondsLeft) => {
    setBubbleTimeLeft(secondsLeft);
  }, []);

  const handleWaterTimerChange = useCallback((secondsLeft) => {
    setWaterTimeLeft(secondsLeft);
  }, []);

  const handleGameOver = useCallback((reason = 'water') => {
    setGameOverReason(reason);
    setGameState('gameover');
  }, []);

  const handleLevelComplete = useCallback((completedLevelId) => {
    setGameState('complete');
    setCompletedIds((prev) => {
      if (prev.includes(completedLevelId)) return prev;
      const next = [...prev, completedLevelId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const handleStart = () => {
    audio.unlock();
    audio.playRingNote(5);
    setGameState('playing');

    // Enter true fullscreen (hides status bar) + lock landscape on mobile
    if (window.matchMedia('(pointer: coarse)').matches) {
      enterImmersiveLandscape();
    }
  };

  const handleToggleSound = () => {
    audio.unlock();
    const enabled = audio.toggle();
    setSoundEnabled(enabled);
  };

  const handleTogglePause = () => {
    if (gameState === 'playing') setGameState('paused');
    else if (gameState === 'paused') setGameState('playing');
  };

  const handleRestart = () => {
    setResetSignal((s) => s + 1);
    setGameState('playing');
    audio.playRingNote(0);
  };

  const handleSelectLevel = (idx) => {
    audio.unlock();
    audio.playRingNote(idx + 2);
    setLevelIndex(idx);
    setResetSignal((s) => s + 1);
    setShowLevelSelect(false);
    setGameState('playing');
  };

  const handleNextLevel = () => {
    if (levelIndex < LEVELS.length - 1) {
      handleSelectLevel(levelIndex + 1);
    }
  };

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const showGameplayUI = gameState !== 'welcome';

  return (
    <div className="game-stage">
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      <GameCanvas
        level={currentLevel}
        gameState={showLevelSelect ? 'paused' : gameState}
        resetSignal={resetSignal}
        keysRef={keysRef}
        onRingCountChange={handleRingCountChange}
        onBubbleTimerChange={handleBubbleTimerChange}
        onWaterTimerChange={handleWaterTimerChange}
        onLevelComplete={handleLevelComplete}
        onGameOver={handleGameOver}
      />

      <Hud
        visible={showGameplayUI}
        collectedCount={ringProgress.collected}
        totalRings={ringProgress.total}
        bubbleTimeLeft={bubbleTimeLeft}
        waterTimeLeft={waterTimeLeft}
        levelSubtitle={currentLevel.subtitle}
        subtitleColor={currentLevel.theme.subtitleColor}
        soundEnabled={soundEnabled}
        isPaused={gameState === 'paused'}
        isFullscreen={isFullscreen}
        canFullscreen={canFullscreen}
        onToggleSound={handleToggleSound}
        onTogglePause={handleTogglePause}
        onToggleFullscreen={handleToggleFullscreen}
        onOpenLevels={() => setShowLevelSelect(true)}
      />

      <TouchControls
        visible={showGameplayUI && !showLevelSelect}
        keysRef={keysRef}
        isBubbleActive={bubbleTimeLeft > 0}
      />

      {gameState === 'welcome' && !showLevelSelect && (
        <HomeMenu
          totalRings={completedIds.reduce((sum, id) => {
            const lvl = LEVELS.find((l) => l.id === id);
            return sum + (lvl ? lvl.rings.length : 0);
          }, 0)}
          isMuted={!soundEnabled}
          canInstall={canInstall}
          showManualHint={showManualHint}
          isIOS={isIOS}
          onPlay={handleStart}
          onOpenLevels={() => setShowLevelSelect(true)}
          onInstall={promptInstall}
          onToggleMute={handleToggleSound}
        />
      )}

      {gameState === 'paused' && !showLevelSelect && (
        <PauseOverlay
          onResume={() => setGameState('playing')}
          onRestart={handleRestart}
          onOpenLevels={() => setShowLevelSelect(true)}
        />
      )}

      {gameState === 'complete' && !showLevelSelect && (
        <CompleteOverlay
          level={currentLevel}
          hasNextLevel={levelIndex < LEVELS.length - 1}
          onNextLevel={handleNextLevel}
          onPlayAgain={handleRestart}
          onOpenLevels={() => setShowLevelSelect(true)}
        />
      )}

      {gameState === 'gameover' && !showLevelSelect && (
        <GameOverOverlay
          level={currentLevel}
          reason={gameOverReason}
          onRetry={handleRestart}
          onOpenLevels={() => setShowLevelSelect(true)}
        />
      )}

      {showLevelSelect && (
        <LevelSelect
          levels={LEVELS}
          currentLevelIndex={levelIndex}
          completedIds={completedIds}
          bgImage="/sunset-bg.png"
          onPlayLevel={handleSelectLevel}
          onBack={() => setShowLevelSelect(false)}
        />
      )}
    </div>
  );
}
