import { useEffect, useRef } from 'react';
import { audio } from '../game/audio';
import { createBall, updateBallExpressions } from '../game/ball';
import { checkObstacleCollision, createObstacles, updateObstacles } from '../game/obstacles';
import {
  drawAmbientParticles,
  drawBall,
  drawBambooGrove,
  drawBubblePowerups,
  drawCherryTree,
  drawGoldenRings,
  drawLantern,
  drawLogPlatforms,
  drawMountains,
  drawMushroom,
  drawObstacles,
  drawSkyAndSun,
  drawTerrain,
  drawWater,
  drawWillowTree,
} from '../game/renderer';

export default function GameCanvas({
  level,
  gameState,
  resetSignal,
  keysRef,
  onRingCountChange,
  onBubbleTimerChange,
  onWaterTimerChange,
  onLevelComplete,
  onGameOver,
}) {
  const canvasRef = useRef(null);
  const gameStateRef = useRef(gameState);
  const levelRef = useRef(level);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    levelRef.current = level;
  }, [level]);

  // Mutable simulation state stored in ref for zero-lag 60fps loop
  const simRef = useRef(null);

  // Initialize or reset simulation when level or resetSignal changes
  useEffect(() => {
    const lvl = level;
    simRef.current = {
      ball: createBall(lvl.spawn),
      rings: lvl.rings.map((r, i) => ({
        x: r.x,
        y: r.y,
        baseY: r.y,
        collected: false,
        bobOffset: i * 0.55,
        shimmer: i * 0.9,
      })),
      powerups: (lvl.powerups || []).map((p, i) => ({
        x: p.x,
        y: p.y,
        baseY: p.y,
        type: p.type,
        collected: false,
        bobOffset: i * 1.1,
      })),
      obstacles: createObstacles(lvl.obstacles),
      lastReportedBubbleSec: 0,
      clouds: lvl.clouds.map((c) => ({ ...c })),
      stars: Array.from({ length: 42 }, () => ({
        nx: Math.random(),
        ny: Math.random(),
        r: 1 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        speed: 1.2 + Math.random() * 2,
      })),
      ambientItems: Array.from({ length: 30 }, () => ({
        x: Math.random() * lvl.worldWidth,
        y: 120 + Math.random() * 380,
        r: 1.6 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.45 + Math.random() * 0.75,
        driftX: 14 + Math.random() * 18,
        driftY: 18 + Math.random() * 22,
      })),
      particles: [],
      ripples: [],
      floatingNotes: [],
      cameraX: 0,
      collectedCount: 0,
      lastReportedWaterSec: 0,
      completionTriggered: false,
      gameOverTriggered: false,
    };
    onRingCountChange(0, lvl.rings.length);
    onBubbleTimerChange(0);
    onWaterTimerChange(0);
  }, [level, resetSignal, onRingCountChange, onBubbleTimerChange, onWaterTimerChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let viewW = window.innerWidth;
    let viewH = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      viewW = parent ? parent.clientWidth : window.innerWidth;
      viewH = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('orientationchange', resizeCanvas);
    resizeCanvas();

    const spawnSparkles = (x, y, count = 12, color = '#FFF6C8') => {
      const sim = simRef.current;
      if (!sim) return;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 35 + Math.random() * 110;
        sim.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 20,
          r: 2 + Math.random() * 3.5,
          alpha: 1,
          decay: 0.9 + Math.random() * 0.6,
          color,
        });
      }
    };

    const spawnNote = (x, y) => {
      const sim = simRef.current;
      if (!sim) return;
      sim.floatingNotes.push({
        x,
        y,
        vy: -42 - Math.random() * 20,
        swayPhase: Math.random() * Math.PI * 2,
        alpha: 1,
        symbol: Math.random() > 0.45 ? '♪' : '♫',
      });
    };

    const resolveBoxCollision = (boxX, boxY, boxW, boxH, bounceFactor = 0.58) => {
      const sim = simRef.current;
      if (!sim) return;
      const { ball } = sim;

      const closestX = Math.max(boxX, Math.min(ball.x, boxX + boxW));
      const closestY = Math.max(boxY, Math.min(ball.y, boxY + boxH));
      const dx = ball.x - closestX;
      const dy = ball.y - closestY;
      const distSq = dx * dx + dy * dy;

      if (distSq < ball.radius * ball.radius) {
        const dist = Math.sqrt(distSq) || 0.001;
        const overlap = ball.radius - dist;
        const nx = dx / dist;
        const ny = dy / dist;

        ball.x += nx * overlap;
        ball.y += ny * overlap;

        const vn = ball.vx * nx + ball.vy * ny;
        if (vn < 0) {
          if (Math.abs(vn) > 130) {
            audio.playBounce(Math.abs(vn) / 480);
            ball.squashX = 1.18;
            ball.squashY = 0.82;
            spawnSparkles(closestX, closestY, 5, 'rgba(255,248,220,0.9)');
          }
          ball.vx -= (1 + bounceFactor) * vn * nx;
          ball.vy -= (1 + bounceFactor) * vn * ny;
        }
        if (ny < -0.5) {
          ball.onGround = true;
        }
      }
    };

    const update = (dt, time) => {
      const sim = simRef.current;
      const lvl = levelRef.current;
      if (!sim || !lvl) return;

      // Clouds always drift serenely
      sim.clouds.forEach((c) => {
        c.x += c.speed * dt;
        if (c.x > viewW + 300) c.x = -c.w - 100;
      });

      if (gameStateRef.current !== 'playing') return;

      const { ball } = sim;
      const keys = keysRef.current;

      // Update active Bubble Power-up timer
      if (ball.bubbleTimer > 0) {
        ball.bubbleTimer = Math.max(0, ball.bubbleTimer - dt);
        const secLeft = Math.ceil(ball.bubbleTimer);
        if (secLeft !== sim.lastReportedBubbleSec) {
          sim.lastReportedBubbleSec = secLeft;
          onBubbleTimerChange(secLeft);
        }
        if (ball.bubbleTimer === 0) {
          audio.playBubblePop();
          spawnSparkles(ball.x, ball.y, 16, '#D6F6FF');
        }
      }

      if (ball.bubbleTimer > 0) {
        // Floating Bubble Mode: free 4-directional air control
        const floatAccelX = 780;
        const floatAccelY = 720;
        const maxFloatX = 300;
        const maxFloatY = 240;

        if (keys.left) ball.vx -= floatAccelX * dt;
        if (keys.right) ball.vx += floatAccelX * dt;
        if (keys.jump) ball.vy -= floatAccelY * dt;
        if (keys.down) ball.vy += floatAccelY * dt;

        // Subtle dreamy hover when idle
        if (!keys.jump && !keys.down) {
          ball.vy += Math.sin(time * 2.6) * 28 * dt;
        }

        ball.vx *= Math.pow(0.32, dt);
        ball.vy *= Math.pow(0.22, dt);
        ball.vx = Math.max(-maxFloatX, Math.min(maxFloatX, ball.vx));
        ball.vy = Math.max(-maxFloatY, Math.min(maxFloatY, ball.vy));
        ball.inWater = false;
        ball.onGround = false;
      } else {
        // Normal Rolling & Bouncing Physics
        const accel = ball.onGround ? 920 : 620;
        const maxSpeed = 340;
        if (keys.left) ball.vx -= accel * dt;
        if (keys.right) ball.vx += accel * dt;

        // Gentle damping
        ball.vx *= Math.pow(ball.onGround ? 0.25 : 0.72, dt);
        ball.vx = Math.max(-maxSpeed, Math.min(maxSpeed, ball.vx));

        // Gravity (gentler in water)
        const gravity = ball.inWater ? 340 : 860;
        ball.vy += gravity * dt;

        // Gentle water buoyancy (no drowning / no game over)
        const inRiverX = lvl.rivers.some((r) => ball.x > r.minX && ball.x < r.maxX);
        const wasInWater = ball.inWater;
        ball.inWater = inRiverX && ball.y + ball.radius > lvl.waterLevel;

        if (ball.inWater) {
          const depth = ball.y + ball.radius - lvl.waterLevel;
          ball.vy -= depth * 18.5 * dt;
          ball.vy *= Math.pow(0.28, dt);
          ball.onGround = true;

          if (!wasInWater && ball.vy > 40) {
            audio.playWaterSplash();
            sim.ripples.push({ x: ball.x, y: lvl.waterLevel, r: 8, maxR: 65, alpha: 0.9 });
            spawnSparkles(ball.x, lvl.waterLevel, 8, '#E6F9FF');
          }
          if (Math.abs(ball.vx) > 35 && Math.random() < dt * 4) {
            sim.ripples.push({ x: ball.x, y: lvl.waterLevel, r: 5, maxR: 38, alpha: 0.6 });
          }
        }

        // Jump / Bounce input
        if (keys.jump && ball.onGround) {
          ball.vy = ball.inWater ? -460 : -525;
          ball.onGround = false;
          ball.squashX = 0.84;
          ball.squashY = 1.18;
          audio.playBounce(0.65);
          spawnSparkles(ball.x, ball.y + ball.radius, 6, '#FFF7D6');
        }
      }

      // Track 5-second water limit (Game Over if in water > 5s)
      if (ball.inWater) {
        ball.waterTimer += dt;
        const secLeft = Math.max(0, Math.ceil(5 - ball.waterTimer));
        if (secLeft !== sim.lastReportedWaterSec) {
          sim.lastReportedWaterSec = secLeft;
          onWaterTimerChange(secLeft);
        }
        if (ball.waterTimer >= 5 && !sim.gameOverTriggered && !sim.completionTriggered) {
          sim.gameOverTriggered = true;
          audio.playWaterGameOver();
          onGameOver('water');
          return;
        }
      } else if (ball.waterTimer > 0) {
        ball.waterTimer = 0;
        if (sim.lastReportedWaterSec !== 0) {
          sim.lastReportedWaterSec = 0;
          onWaterTimerChange(0);
        }
      }

      // Update patrolling obstacles & check collision
      updateObstacles(sim.obstacles, dt);
      const hitObs = checkObstacleCollision(ball, sim.obstacles);
      if (hitObs && !sim.gameOverTriggered && !sim.completionTriggered) {
        if (ball.bubbleTimer > 0) {
          // Bubble shield gently bounces away from obstacle
          const dx = ball.x - hitObs.x || 1;
          const dy = ball.y - hitObs.y || -1;
          const len = Math.hypot(dx, dy) || 1;
          ball.vx = (dx / len) * 260;
          ball.vy = (dy / len) * 240;
          audio.playBounce(0.5);
          spawnSparkles(ball.x, ball.y, 10, '#C7F4FF');
        } else {
          sim.gameOverTriggered = true;
          audio.playWaterGameOver();
          onGameOver('obstacle');
          return;
        }
      }

      // Move ball
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.rotation += (ball.vx * dt) / ball.radius;

      // Sky ceiling clamp
      if (ball.y < 70) {
        ball.y = 70;
        ball.vy = Math.max(0, ball.vy);
      }

      // World horizontal bounds
      if (ball.x < ball.radius + 10) {
        ball.x = ball.radius + 10;
        ball.vx = Math.abs(ball.vx) * 0.5;
      }
      if (ball.x > lvl.worldWidth - ball.radius - 10) {
        ball.x = lvl.worldWidth - ball.radius - 10;
        ball.vx = -Math.abs(ball.vx) * 0.5;
      }

      // Update eye tracking, blinking, and damped spring squish & stretch
      updateBallExpressions(ball, dt);

      // Collisions
      ball.onGround = ball.inWater;
      for (const s of lvl.terrainSolids) {
        if (s.type === 'ramp') {
          resolveBoxCollision(s.x, s.y, s.w, s.h, 0.52);
        } else {
          resolveBoxCollision(s.x, s.y, s.w, s.h, s.type === 'bridge' ? 0.55 : 0.6);
        }
      }
      for (const p of lvl.logPlatforms) {
        const py = p.y + Math.sin(time * 1.8 + p.bobOffset) * 5;
        resolveBoxCollision(p.x, py, p.w, p.h, 0.66);
      }

      // Delicate sparkling golden-white particle trail
      const speed = Math.hypot(ball.vx, ball.vy);
      ball.trailTimer += dt;
      if (speed > 45 && ball.trailTimer > 0.03) {
        ball.trailTimer = 0;
        sim.particles.push({
          x: ball.x + (Math.random() - 0.5) * 14,
          y: ball.y + (Math.random() - 0.5) * 14,
          vx: -ball.vx * 0.08 + (Math.random() - 0.5) * 16,
          vy: -ball.vy * 0.08 - 10 + (Math.random() - 0.5) * 16,
          r: 1.8 + Math.random() * 2.8,
          alpha: 0.9,
          decay: 1.35,
          color: Math.random() > 0.4 ? '#FFF9E2' : '#FFE082',
        });
      }

      // Collect bubble power-ups
      sim.powerups.forEach((p) => {
        if (p.collected) return;
        p.y = p.baseY + Math.sin(time * 2.2 + p.bobOffset) * 8;
        const dist = Math.hypot(ball.x - p.x, ball.y - p.y);
        if (dist < ball.radius + 26) {
          p.collected = true;
          ball.bubbleTimer = 10;
          sim.lastReportedBubbleSec = 10;
          onBubbleTimerChange(10);
          audio.playBubblePickup();
          spawnSparkles(p.x, p.y, 20, '#C7F4FF');
        }
      });

      // Collect golden rings
      sim.rings.forEach((ring) => {
        if (ring.collected) return;
        ring.y = ring.baseY + Math.sin(time * 2.1 + ring.bobOffset) * 7;
        const dist = Math.hypot(ball.x - ring.x, ball.y - ring.y);
        if (dist < ball.radius + 30) {
          ring.collected = true;
          sim.collectedCount++;
          onRingCountChange(sim.collectedCount, sim.rings.length);
          audio.playRingNote(sim.collectedCount - 1);
          spawnSparkles(ring.x, ring.y, 18, '#FFE27A');
          spawnNote(ring.x, ring.y - 10);

          if (sim.collectedCount >= sim.rings.length && !sim.completionTriggered) {
            sim.completionTriggered = true;
            setTimeout(() => {
              audio.playCompletionChord();
              onLevelComplete(lvl.id);
            }, 650);
          }
        }
      });

      // Update particles
      for (let i = sim.particles.length - 1; i >= 0; i--) {
        const p = sim.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;
        if (p.alpha <= 0) sim.particles.splice(i, 1);
      }

      // Update ripples
      for (let i = sim.ripples.length - 1; i >= 0; i--) {
        const r = sim.ripples[i];
        r.r += 48 * dt;
        r.alpha -= 0.75 * dt;
        if (r.alpha <= 0 || r.r >= r.maxR) sim.ripples.splice(i, 1);
      }

      // Update floating musical notes
      for (let i = sim.floatingNotes.length - 1; i >= 0; i--) {
        const n = sim.floatingNotes[i];
        n.y += n.vy * dt;
        n.x += Math.sin(time * 3.5 + n.swayPhase) * 18 * dt;
        n.alpha -= 0.55 * dt;
        if (n.alpha <= 0) sim.floatingNotes.splice(i, 1);
      }

      // Smooth horizontal camera follow
      const worldScale = Math.min(1, Math.max(0.58, viewH / 640));
      const logicalW = viewW / worldScale;
      const targetCamX = Math.max(0, Math.min(lvl.worldWidth - logicalW, ball.x - logicalW * 0.38));
      sim.cameraX += (targetCamX - sim.cameraX) * Math.min(1, dt * 4.5);
    };

    const render = (time) => {
      const sim = simRef.current;
      const lvl = levelRef.current;
      if (!sim || !lvl) return;

      const worldScale = Math.min(1, Math.max(0.58, viewH / 640));
      const logicalW = viewW / worldScale;
      const logicalH = viewH / worldScale;
      const offsetY = logicalH - 680;

      drawSkyAndSun(ctx, viewW, viewH, lvl, sim.clouds, sim.stars, time);

      ctx.save();
      ctx.scale(worldScale, worldScale);

      drawMountains(ctx, logicalW, logicalH, offsetY, sim.cameraX, lvl.theme);

      ctx.save();
      ctx.translate(-sim.cameraX, offsetY);

      lvl.cherryTrees.forEach((t) => drawCherryTree(ctx, t.x, t.y, t.s));
      lvl.willowTrees.forEach((t) => drawWillowTree(ctx, t.x, t.y, t.s));
      lvl.bambooGroves.forEach((b) => drawBambooGrove(ctx, b.x, b.y, b.s, time));
      lvl.lanterns.forEach((l) => drawLantern(ctx, l.x, l.y, time));

      drawWater(ctx, lvl, sim.ripples, time);
      drawTerrain(ctx, lvl);
      lvl.mushrooms.forEach((m) => drawMushroom(ctx, m.x, m.y, m.s));
      drawLogPlatforms(ctx, lvl.logPlatforms, time);
      drawGoldenRings(ctx, sim.rings, time);
      drawBubblePowerups(ctx, sim.powerups, time);
      drawObstacles(ctx, sim.obstacles, time);

      // Particles
      sim.particles.forEach((p) => {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      drawBall(ctx, sim.ball, time);

      // Floating musical notes
      ctx.font = 'bold 24px Quicksand, sans-serif';
      ctx.textAlign = 'center';
      sim.floatingNotes.forEach((n) => {
        ctx.fillStyle = `rgba(255, 244, 184, ${Math.max(0, n.alpha)})`;
        ctx.fillText(n.symbol, n.x, n.y);
      });

      drawAmbientParticles(ctx, sim.ambientItems, lvl, time);

      ctx.restore();
      ctx.restore();
    };

    let lastTime = performance.now();
    let rafId = 0;

    const loop = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;
      const time = now / 1000;

      update(dt, time);
      render(time);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('orientationchange', resizeCanvas);
    };
  }, [keysRef, onBubbleTimerChange, onGameOver, onLevelComplete, onRingCountChange, onWaterTimerChange]);

  return <canvas ref={canvasRef} />;
}
