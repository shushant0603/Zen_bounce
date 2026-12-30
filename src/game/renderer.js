/**
 * Theme-driven 2D Canvas renderer for Zen Bounce.
 * Preserves the exact soft, layered, cozy aesthetic across all levels.
 */

export function drawSkyAndSun(ctx, viewW, viewH, level, clouds, stars, time) {
  const { theme } = level;

  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0.0, theme.skyStops[0]);
  sky.addColorStop(0.28, theme.skyStops[1]);
  sky.addColorStop(0.62, theme.skyStops[2]);
  sky.addColorStop(1.0, theme.skyStops[3]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, viewW, viewH);

  // Twinkling night/dusk stars
  if (theme.stars && stars.length > 0) {
    stars.forEach((s) => {
      const alpha = 0.35 + (Math.sin(time * s.speed + s.phase) * 0.5 + 0.5) * 0.6;
      ctx.fillStyle = `rgba(255, 252, 235, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.nx * viewW, s.ny * viewH * 0.55, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Soft glowing sun / moon haze
  const sx = viewW * theme.sunPos.x;
  const sy = viewH * theme.sunPos.y;
  const sunGrad = ctx.createRadialGradient(sx, sy, 10, sx, sy, viewH * 0.48);
  sunGrad.addColorStop(0, theme.sunColors[0]);
  sunGrad.addColorStop(0.5, theme.sunColors[1]);
  sunGrad.addColorStop(1, theme.sunColors[2]);
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, viewW, viewH);

  // Moon (crescent or full)
  if (theme.moon) {
    const mx = viewW * theme.moon.x;
    const my = viewH * theme.moon.y;
    const r = theme.moon.type === 'full' ? 30 : 24;
    ctx.save();
    ctx.fillStyle = theme.moon.color;
    ctx.shadowColor = 'rgba(255, 245, 200, 0.7)';
    ctx.shadowBlur = theme.moon.type === 'full' ? 28 : 18;
    ctx.beginPath();
    ctx.arc(mx, my, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    if (theme.moon.type === 'crescent' && theme.moon.cutout) {
      ctx.fillStyle = theme.moon.cutout;
      ctx.beginPath();
      ctx.arc(mx - 8, my - 5, 21, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Soft drifting clouds
  clouds.forEach((c) => {
    ctx.save();
    ctx.fillStyle = theme.cloudColor;
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, c.w * 0.5, 24, 0, 0, Math.PI * 2);
    ctx.ellipse(c.x - c.w * 0.22, c.y + 8, c.w * 0.28, 18, 0, 0, Math.PI * 2);
    ctx.ellipse(c.x + c.w * 0.22, c.y + 6, c.w * 0.3, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

export function drawMountains(ctx, viewW, viewH, offsetY, cameraX, theme) {
  // Distant hazy mountains (parallax 0.18)
  ctx.fillStyle = theme.mountainFar;
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  const p1 = -(cameraX * 0.18) % 600;
  for (let x = p1 - 600; x < viewW + 600; x += 300) {
    ctx.quadraticCurveTo(x + 150, offsetY + 210, x + 300, offsetY + 350);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Mid hills (parallax 0.32)
  ctx.fillStyle = theme.mountainNear;
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  const p2 = -(cameraX * 0.32) % 520;
  for (let x = p2 - 520; x < viewW + 520; x += 260) {
    ctx.quadraticCurveTo(x + 130, offsetY + 275, x + 260, offsetY + 410);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();
}

export function drawCherryTree(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#6f4e45';
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.quadraticCurveTo(-5, -60, -2, -110);
  ctx.lineTo(9, -110);
  ctx.quadraticCurveTo(6, -55, 13, 0);
  ctx.closePath();
  ctx.fill();

  const blobs = [
    { x: -38, y: -115, r: 36, c: '#f2a4b6' },
    { x: 35, y: -112, r: 34, c: '#f2a4b6' },
    { x: 0, y: -145, r: 44, c: '#f8bdd0' },
    { x: -18, y: -130, r: 32, c: '#fbd1de' },
    { x: 22, y: -128, r: 30, c: '#fbd1de' },
  ];
  blobs.forEach((b) => {
    ctx.fillStyle = b.c;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

export function drawWillowTree(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#6e5246';
  ctx.beginPath();
  ctx.moveTo(-9, 0);
  ctx.quadraticCurveTo(-4, -55, -2, -100);
  ctx.lineTo(8, -100);
  ctx.quadraticCurveTo(5, -50, 11, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#8fad6d';
  ctx.beginPath();
  ctx.ellipse(0, -120, 56, 36, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(130, 165, 92, 0.78)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let vx = -42; vx <= 42; vx += 14) {
    ctx.beginPath();
    ctx.moveTo(vx, -110);
    ctx.quadraticCurveTo(vx + Math.sin(vx) * 6, -65, vx + 4, -28 + Math.abs(vx) * 0.35);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawBambooGrove(ctx, x, y, s, time) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  const stalks = [
    { ox: -18, h: 155, w: 6, color: '#5b8e6b' },
    { ox: -4, h: 190, w: 7, color: '#6da37b' },
    { ox: 12, h: 168, w: 6, color: '#4f7f5f' },
  ];
  stalks.forEach((st, idx) => {
    const sway = Math.sin(time * 1.4 + x + idx) * 4;
    ctx.strokeStyle = st.color;
    ctx.lineWidth = st.w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(st.ox, 0);
    ctx.quadraticCurveTo(st.ox + sway * 0.4, -st.h * 0.5, st.ox + sway, -st.h);
    ctx.stroke();

    // Bamboo nodes
    ctx.strokeStyle = 'rgba(220, 245, 220, 0.45)';
    ctx.lineWidth = 1.5;
    for (let seg = 32; seg < st.h - 20; seg += 34) {
      const t = seg / st.h;
      const nx = st.ox + sway * t * t;
      ctx.beginPath();
      ctx.moveTo(nx - st.w * 0.6, -seg);
      ctx.lineTo(nx + st.w * 0.6, -seg);
      ctx.stroke();
    }

    // Soft leaf clusters
    ctx.fillStyle = '#7bb587';
    ctx.beginPath();
    ctx.ellipse(st.ox + sway - 10, -st.h + 14, 12, 4, -0.4, 0, Math.PI * 2);
    ctx.ellipse(st.ox + sway + 11, -st.h + 26, 13, 4, 0.35, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

export function drawLantern(ctx, x, y, time) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#6a4638';
  ctx.fillRect(-4, -85, 8, 85);
  ctx.fillRect(-4, -85, 28, 7);

  const flicker = 0.92 + Math.sin(time * 4.2 + x) * 0.08;
  const glow = ctx.createRadialGradient(20, -64, 2, 20, -64, 34 * flicker);
  glow.addColorStop(0, 'rgba(255, 224, 128, 0.85)');
  glow.addColorStop(1, 'rgba(255, 190, 90, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(20, -64, 34 * flicker, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffe58f';
  ctx.fillRect(14, -74, 12, 16);
  ctx.fillStyle = '#5a3a2d';
  ctx.fillRect(12, -76, 16, 3);
  ctx.fillRect(12, -58, 16, 3);
  ctx.restore();
}

export function drawMushroom(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#f2e4ce';
  ctx.fillRect(-4, -14, 8, 14);
  ctx.fillStyle = '#d9583e';
  ctx.beginPath();
  ctx.arc(0, -14, 13, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#fff3df';
  ctx.beginPath();
  ctx.arc(-5, -19, 2.2, 0, Math.PI * 2);
  ctx.arc(4, -21, 1.8, 0, Math.PI * 2);
  ctx.arc(6, -16, 1.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawWater(ctx, level, ripples, time) {
  const { waterLevel, rivers, lotuses, theme } = level;

  const riverGrad = ctx.createLinearGradient(0, waterLevel, 0, waterLevel + 180);
  riverGrad.addColorStop(0, theme.waterColors[0]);
  riverGrad.addColorStop(0.5, theme.waterColors[1]);
  riverGrad.addColorStop(1, theme.waterColors[2]);
  ctx.fillStyle = riverGrad;

  rivers.forEach((r) => {
    ctx.fillRect(r.x, waterLevel, r.w, 260);
  });

  // Soft shimmering water highlights
  ctx.strokeStyle = 'rgba(255, 248, 225, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  rivers.forEach((r) => {
    ctx.moveTo(r.x, waterLevel + 2);
    ctx.lineTo(r.x + r.w, waterLevel + 2);
  });
  ctx.stroke();

  // Lotus flowers & lily pads
  lotuses.forEach((l, i) => {
    const ly = waterLevel + 6 + Math.sin(time * 1.6 + i) * 2;
    ctx.save();
    ctx.translate(l.x, ly);
    ctx.scale(l.s, l.s);
    ctx.fillStyle = '#6da368';
    ctx.beginPath();
    ctx.ellipse(0, 4, 22, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8c3cf';
    ctx.beginPath();
    ctx.ellipse(-6, -2, 7, 4, -0.5, 0, Math.PI * 2);
    ctx.ellipse(6, -2, 7, 4, 0.5, 0, Math.PI * 2);
    ctx.ellipse(0, -5, 5, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Ripples
  ripples.forEach((r) => {
    ctx.strokeStyle = `rgba(255, 250, 235, ${r.alpha})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(r.x, r.y + 3, r.r, r.r * 0.22, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
}

export function drawTerrain(ctx, level) {
  const { terrainSolids, theme } = level;
  for (const s of terrainSolids) {
    if (s.type === 'hill') {
      const earth = ctx.createLinearGradient(0, s.y, 0, s.y + 200);
      earth.addColorStop(0, theme.earthTop);
      earth.addColorStop(1, theme.earthBottom);
      ctx.fillStyle = earth;
      ctx.beginPath();
      ctx.roundRect(s.x, s.y, s.w, s.h, [22, 22, 0, 0]);
      ctx.fill();

      const grass = ctx.createLinearGradient(0, s.y, 0, s.y + 38);
      grass.addColorStop(0, theme.grassTop);
      grass.addColorStop(1, theme.grassBottom);
      ctx.fillStyle = grass;
      ctx.beginPath();
      ctx.roundRect(s.x - 4, s.y - 2, s.w + 8, 34, [20, 20, 14, 14]);
      ctx.fill();
    } else if (s.type === 'bridge') {
      ctx.fillStyle = '#8b5e3c';
      ctx.beginPath();
      ctx.roundRect(s.x, s.y, s.w, s.h, 6);
      ctx.fill();

      ctx.fillStyle = '#6f472c';
      ctx.fillRect(s.x + 28, s.y + s.h, 12, 46);
      ctx.fillRect(s.x + s.w - 40, s.y + s.h, 12, 46);
      ctx.fillRect(s.x + s.w / 2 - 6, s.y + s.h, 12, 46);
    } else if (s.type === 'ramp') {
      ctx.save();
      ctx.translate(s.x + s.w / 2, s.y + s.h / 2);
      ctx.rotate(s.angle);
      ctx.fillStyle = '#8f603e';
      ctx.beginPath();
      ctx.roundRect(-s.w / 2, -s.h / 2, s.w, s.h, 6);
      ctx.fill();
      ctx.restore();
    }
  }
}

export function drawLogPlatforms(ctx, logPlatforms, time) {
  logPlatforms.forEach((p) => {
    const py = p.y + Math.sin(time * 1.8 + p.bobOffset) * 5;
    ctx.fillStyle = 'rgba(70, 40, 30, 0.16)';
    ctx.beginPath();
    ctx.ellipse(p.x + p.w / 2, py + p.h + 10, p.w * 0.42, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    const logGrad = ctx.createLinearGradient(0, py, 0, py + p.h);
    logGrad.addColorStop(0, '#c08b5c');
    logGrad.addColorStop(0.5, '#9d6a42');
    logGrad.addColorStop(1, '#734a2b');
    ctx.fillStyle = logGrad;
    ctx.beginPath();
    ctx.roundRect(p.x, py, p.w, p.h, 12);
    ctx.fill();

    ctx.fillStyle = '#dfc396';
    ctx.fillRect(p.x + 18, py - 1, 7, p.h + 2);
    ctx.fillRect(p.x + p.w - 25, py - 1, 7, p.h + 2);
  });
}

export function drawGoldenRings(ctx, rings, time) {
  rings.forEach((ring) => {
    if (ring.collected) return;
    ctx.save();
    ctx.translate(ring.x, ring.y);

    const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, 44);
    glow.addColorStop(0, 'rgba(255, 224, 115, 0.42)');
    glow.addColorStop(1, 'rgba(255, 224, 115, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#f5c23b';
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.ellipse(0, 0, 17, 25, 0, 0, Math.PI * 2);
    ctx.stroke();

    const pulse = 0.55 + Math.sin(time * 3.5 + ring.shimmer) * 0.35;
    ctx.strokeStyle = `rgba(255, 250, 215, ${pulse})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 17, 25, 0, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx.stroke();

    ctx.restore();
  });
}

function drawBallFace(ctx, ball, time = 0) {
  const isScaredInWater = ball.inWater;
  const shiverX = isScaredInWater ? Math.sin(time * 38) * 1.4 : 0;
  const shiverY = isScaredInWater ? Math.cos(time * 31) * 0.8 : 0;
  const faceX = ball.eyeLookX * 6.5 + shiverX;
  const faceY = ball.eyeLookY * 3.5 + shiverY;
  const isHappyJump = !isScaredInWater && ball.vy < -160;
  const isSurprisedFall = !isScaredInWater && ball.vy > 340;
  const eyeSpacing = 8.2;
  const eyeY = -1 + faceY;

  // Rosy blush cheeks (pale blue-tint when scared in water, rosy otherwise)
  ctx.fillStyle = isScaredInWater ? 'rgba(180, 225, 255, 0.45)' : 'rgba(255, 182, 193, 0.52)';
  ctx.beginPath();
  ctx.ellipse(faceX - eyeSpacing - 4.5, eyeY + 6.5, 4.2, 2.4, 0, 0, Math.PI * 2);
  ctx.ellipse(faceX + eyeSpacing + 4.5, eyeY + 6.5, 4.2, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();

  if (isScaredInWater) {
    // Panicked wide eyes with tiny pupils + worried eyebrows + wavy scared mouth
    [-eyeSpacing, eyeSpacing].forEach((ex, idx) => {
      ctx.fillStyle = '#fffdf9';
      ctx.beginPath();
      ctx.ellipse(faceX + ex, eyeY - 0.5, 5.2, 6.4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tiny panicked pupils looking up/around
      ctx.fillStyle = '#2d1212';
      ctx.beginPath();
      ctx.arc(faceX + ex + ball.eyeLookX * 1.2, eyeY - 1.5, 1.65, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.beginPath();
      ctx.arc(faceX + ex + ball.eyeLookX * 1.2 - 0.7, eyeY - 2.3, 0.85, 0, Math.PI * 2);
      ctx.fill();

      // Worried eyebrows (/ \)
      ctx.strokeStyle = '#3d1514';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (idx === 0) {
        ctx.moveTo(faceX + ex - 4.5, eyeY - 7.5);
        ctx.lineTo(faceX + ex + 3.2, eyeY - 9.5);
      } else {
        ctx.moveTo(faceX + ex - 3.2, eyeY - 9.5);
        ctx.lineTo(faceX + ex + 4.5, eyeY - 7.5);
      }
      ctx.stroke();
    });

    // Trembling wavy scared mouth
    ctx.strokeStyle = '#3d1514';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(faceX - 5.5, eyeY + 9);
    ctx.quadraticCurveTo(faceX - 2.5, eyeY + 6.5, faceX, eyeY + 9);
    ctx.quadraticCurveTo(faceX + 2.5, eyeY + 11.2, faceX + 5.5, eyeY + 8.8);
    ctx.stroke();

    // Cute panic sweat drop
    ctx.fillStyle = 'rgba(215, 245, 255, 0.9)';
    ctx.beginPath();
    ctx.arc(faceX + 15.5, eyeY - 9, 2.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (isHappyJump) {
    // Happy curved arc eyes (^ ^) + smile
    ctx.strokeStyle = '#3d1514';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    [-eyeSpacing, eyeSpacing].forEach((ex) => {
      ctx.beginPath();
      ctx.arc(faceX + ex, eyeY + 2, 4.2, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.arc(faceX, eyeY + 6.2, 3.8, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  } else if (ball.isBlinking && !isSurprisedFall) {
    // Soft natural blink
    ctx.strokeStyle = '#3d1514';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    [-eyeSpacing, eyeSpacing].forEach((ex) => {
      ctx.beginPath();
      ctx.moveTo(faceX + ex - 3.6, eyeY + 1);
      ctx.lineTo(faceX + ex + 3.6, eyeY + 1);
      ctx.stroke();
    });
  } else {
    // Cute tracking eyes (widen slightly when falling fast)
    const eyeRx = isSurprisedFall ? 4.8 : 4.2;
    const eyeRy = isSurprisedFall ? 6.0 : 5.0;
    const pupilR = isSurprisedFall ? 2.1 : 2.5;
    [-eyeSpacing, eyeSpacing].forEach((ex) => {
      ctx.fillStyle = '#fffdf9';
      ctx.beginPath();
      ctx.ellipse(faceX + ex, eyeY, eyeRx, eyeRy, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2d1212';
      ctx.beginPath();
      ctx.arc(faceX + ex + ball.eyeLookX * 1.5, eyeY + ball.eyeLookY * 1.3, pupilR, 0, Math.PI * 2);
      ctx.fill();

      // Sparkle catchlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(faceX + ex + ball.eyeLookX * 1.5 - 1, eyeY + ball.eyeLookY * 1.3 - 1.2, 0.95, 0, Math.PI * 2);
      ctx.fill();
    });

    // Tiny 'o' mouth when surprised during fast fall
    if (isSurprisedFall) {
      ctx.strokeStyle = '#3d1514';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.arc(faceX, eyeY + 8.5, 2.2, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

function drawHedgehog(ctx, obs, time) {
  ctx.save();
  ctx.translate(obs.x, obs.y);
  ctx.scale(obs.dir, 1);

  const walk = Math.sin(time * 9 + obs.phase) * 2;

  // Soft shadow
  ctx.fillStyle = 'rgba(50, 30, 20, 0.2)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 24, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Little feet
  ctx.fillStyle = '#8b8a85';
  ctx.beginPath();
  ctx.ellipse(-10 + walk, -3, 5, 3.5, 0, 0, Math.PI * 2);
  ctx.ellipse(10 - walk, -3, 5, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Leafy spiky shell
  ctx.fillStyle = '#6c7c48';
  ctx.beginPath();
  ctx.arc(-3, -15, 20, Math.PI * 0.92, Math.PI * 2.02);
  ctx.fill();

  // Cute spines
  ctx.fillStyle = '#88995b';
  for (let a = Math.PI * 1.05; a <= Math.PI * 1.85; a += 0.26) {
    const sx = -3 + Math.cos(a) * 21;
    const sy = -15 + Math.sin(a) * 21;
    ctx.beginPath();
    ctx.arc(sx, sy, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft grey-cream face
  ctx.fillStyle = '#d4d0c8';
  ctx.beginPath();
  ctx.ellipse(12, -13, 14, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sleepy half-lidded eye
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(14, -15, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2d2522';
  ctx.beginPath();
  ctx.arc(15, -14.5, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#b9b4ab';
  ctx.fillRect(10, -19, 8, 3.2);

  // Tiny nose
  ctx.fillStyle = '#4a3832';
  ctx.beginPath();
  ctx.arc(25, -12, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawStoneGolem(ctx, obs, time) {
  ctx.save();
  ctx.translate(obs.x, obs.y);
  ctx.scale(obs.dir, 1);

  const step = Math.sin(time * 7 + obs.phase) * 3;

  // Shadow
  ctx.fillStyle = 'rgba(50, 30, 20, 0.2)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.fillStyle = '#7b8086';
  ctx.beginPath();
  ctx.roundRect(-11, -12 + step * 0.5, 8, 12, 4);
  ctx.roundRect(3, -12 - step * 0.5, 8, 12, 4);
  ctx.fill();

  // Boxy stone body
  const bodyGrad = ctx.createLinearGradient(-18, -44, 18, -10);
  bodyGrad.addColorStop(0, '#a8adb3');
  bodyGrad.addColorStop(1, '#7a8087');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.roundRect(-18, -42, 36, 32, 9);
  ctx.fill();

  // Acorn cap
  ctx.fillStyle = '#8b5e3c';
  ctx.beginPath();
  ctx.ellipse(0, -43, 19, 9, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#6f482b';
  ctx.fillRect(-19, -44, 38, 4);
  // Little green leaf on cap
  ctx.fillStyle = '#7ea850';
  ctx.beginPath();
  ctx.ellipse(7, -53, 8, 3.5, -0.45, 0, Math.PI * 2);
  ctx.fill();

  // Unbothered sleepy eyes
  ctx.fillStyle = '#fffdf9';
  ctx.beginPath();
  ctx.arc(-6, -27, 4, 0, Math.PI * 2);
  ctx.arc(8, -27, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2d2926';
  ctx.beginPath();
  ctx.arc(-5, -26.5, 2, 0, Math.PI * 2);
  ctx.arc(9, -26.5, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8e9399';
  ctx.fillRect(-11, -32, 10, 3.8);
  ctx.fillRect(3, -32, 10, 3.8);

  // Tiny frown
  ctx.strokeStyle = '#3d3734';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-2, -19);
  ctx.lineTo(4, -19);
  ctx.stroke();

  // Tiny glowing lantern held in front
  const glow = ctx.createRadialGradient(22, -22, 1, 22, -22, 16);
  glow.addColorStop(0, 'rgba(255, 224, 128, 0.85)');
  glow.addColorStop(1, 'rgba(255, 190, 90, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(22, -22, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffe58f';
  ctx.fillRect(19, -26, 6, 8);

  ctx.restore();
}

function drawGrumpyCloud(ctx, obs) {
  ctx.save();
  ctx.translate(obs.x, obs.y);

  // Soft pastel cloud puffs
  ctx.fillStyle = '#dce8f5';
  ctx.beginPath();
  ctx.arc(-14, 2, 14, 0, Math.PI * 2);
  ctx.arc(14, 2, 14, 0, Math.PI * 2);
  ctx.arc(0, -6, 17, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#eef5fc';
  ctx.beginPath();
  ctx.arc(-10, -2, 11, 0, Math.PI * 2);
  ctx.arc(10, -2, 11, 0, Math.PI * 2);
  ctx.arc(0, -8, 13, 0, Math.PI * 2);
  ctx.fill();

  // Closed sleepy/grumpy eyes
  ctx.strokeStyle = '#4f5d73';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  [-8, 8].forEach((ex) => {
    ctx.beginPath();
    ctx.arc(ex, -1, 3.8, 0.15, Math.PI - 0.15);
    ctx.stroke();
  });

  // Tiny grumpy frown
  ctx.beginPath();
  ctx.arc(0, 7, 3.5, Math.PI + 0.3, Math.PI * 2 - 0.3);
  ctx.stroke();

  ctx.restore();
}

function drawWoodenWheel(ctx, obs) {
  ctx.save();
  ctx.translate(obs.x, obs.y);
  ctx.rotate(obs.angle);

  // Outer wooden rim
  ctx.strokeStyle = '#8b5e3c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, obs.radius, 0, Math.PI * 2);
  ctx.stroke();

  // Spokes
  ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * -obs.radius, Math.sin(a) * -obs.radius);
    ctx.lineTo(Math.cos(a) * obs.radius, Math.sin(a) * obs.radius);
    ctx.stroke();
  }

  // Center hub
  ctx.fillStyle = '#6f472c';
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawObstacles(ctx, obstacles, time) {
  obstacles.forEach((obs) => {
    if (obs.type === 'hedgehog') drawHedgehog(ctx, obs, time);
    else if (obs.type === 'golem') drawStoneGolem(ctx, obs, time);
    else if (obs.type === 'cloud') drawGrumpyCloud(ctx, obs);
    else if (obs.type === 'wheel') drawWoodenWheel(ctx, obs);
  });
}

export function drawBubblePowerups(ctx, powerups, time) {
  powerups.forEach((p) => {
    if (p.collected) return;
    ctx.save();
    ctx.translate(p.x, p.y);

    const pulse = 1 + Math.sin(time * 2.8 + p.bobOffset) * 0.05;
    ctx.scale(pulse, pulse);

    // Soft pastel aura
    const aura = ctx.createRadialGradient(0, 0, 8, 0, 0, 34);
    aura.addColorStop(0, 'rgba(195, 245, 255, 0.38)');
    aura.addColorStop(0.65, 'rgba(255, 210, 245, 0.2)');
    aura.addColorStop(1, 'rgba(195, 245, 255, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fill();

    // Iridescent bubble body
    const bodyGrad = ctx.createRadialGradient(-7, -8, 2, 0, 0, 21);
    bodyGrad.addColorStop(0, 'rgba(255, 255, 255, 0.52)');
    bodyGrad.addColorStop(0.55, 'rgba(185, 238, 255, 0.24)');
    bodyGrad.addColorStop(0.88, 'rgba(255, 200, 235, 0.36)');
    bodyGrad.addColorStop(1, 'rgba(180, 242, 255, 0.72)');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 21, 0, Math.PI * 2);
    ctx.fill();

    // Crisp soap-bubble rim
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 21, 0, Math.PI * 2);
    ctx.stroke();

    // Glossy specular arc
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, 15, -Math.PI * 0.82, -Math.PI * 0.38);
    ctx.stroke();

    // Tiny inner sparkle
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.arc(7, 7, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  });
}

export function drawBall(ctx, ball, time = 0) {
  ctx.save();
  ctx.translate(ball.x, ball.y);
  ctx.scale(ball.squashX, ball.squashY);

  ctx.shadowColor = 'rgba(130, 30, 25, 0.28)';
  ctx.shadowBlur = 16;

  const grad = ctx.createRadialGradient(-ball.radius * 0.35, -ball.radius * 0.35, 3, 0, 0, ball.radius);
  grad.addColorStop(0, '#ff9c90');
  grad.addColorStop(0.32, '#ef423a');
  grad.addColorStop(0.78, '#c92622');
  grad.addColorStop(1, '#8c1718');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, ball.radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 0;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.beginPath();
  ctx.ellipse(-ball.radius * 0.34, -ball.radius * 0.38, ball.radius * 0.28, ball.radius * 0.16, -0.55, 0, Math.PI * 2);
  ctx.fill();

  // Living Ball expressive face
  drawBallFace(ctx, ball, time);

  ctx.restore();

  // Active floating bubble shield around the ball
  if (ball.bubbleTimer > 0) {
    const isWarning = ball.bubbleTimer <= 2.5;
    const flicker = isWarning ? 0.55 + Math.sin(time * 14) * 0.35 : 1;
    const bubbleR = ball.radius + 13 + Math.sin(time * 3.5) * 1.2;

    ctx.save();
    ctx.translate(ball.x, ball.y);
    ctx.globalAlpha = flicker;

    const shieldGrad = ctx.createRadialGradient(-10, -12, 4, 0, 0, bubbleR);
    shieldGrad.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    shieldGrad.addColorStop(0.65, 'rgba(180, 238, 255, 0.16)');
    shieldGrad.addColorStop(0.9, 'rgba(255, 200, 235, 0.28)');
    shieldGrad.addColorStop(1, 'rgba(195, 245, 255, 0.72)');
    ctx.fillStyle = shieldGrad;
    ctx.beginPath();
    ctx.arc(0, 0, bubbleR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, bubbleR, 0, Math.PI * 2);
    ctx.stroke();

    // Glossy highlight arc on bubble
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, bubbleR - 5, -Math.PI * 0.82, -Math.PI * 0.4);
    ctx.stroke();

    ctx.restore();
  }
}

export function drawAmbientParticles(ctx, ambientItems, level, time) {
  const { ambientType, ambientColor } = level.theme;

  ambientItems.forEach((f) => {
    if (ambientType === 'petals') {
      const fx = ((f.x + time * f.driftX + Math.sin(time * f.speed + f.phase) * 24) % (level.worldWidth + 100));
      const fy = ((f.y + time * f.driftY) % 540);
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(time * f.speed + f.phase);
      ctx.fillStyle = `rgba(${ambientColor}, 0.72)`;
      ctx.beginPath();
      ctx.ellipse(0, 0, f.r * 1.9, f.r * 0.95, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      const fx = f.x + Math.sin(time * f.speed + f.phase) * 18;
      const fy = f.y + Math.cos(time * f.speed * 0.8 + f.phase) * 12;
      const a = 0.25 + (Math.sin(time * 2.2 + f.phase) * 0.5 + 0.5) * 0.55;
      ctx.fillStyle = `rgba(${ambientColor}, ${a})`;
      ctx.beginPath();
      ctx.arc(fx, fy, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}
