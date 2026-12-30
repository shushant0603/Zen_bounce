/**
 * Ball entity factory and physics/expression helpers.
 * Structured separately so future skins, accessories, and abilities can plug in cleanly.
 */

export function createBall(spawn = { x: 240, y: 380 }) {
  return {
    x: spawn.x,
    y: spawn.y,
    vx: 0,
    vy: 0,
    radius: 26,
    rotation: 0,
    onGround: false,
    inWater: false,
    squashX: 1,
    squashY: 1,
    squashVx: 0,
    squashVy: 0,
    eyeLookX: 0,
    eyeLookY: 0,
    blinkTimer: 2.8,
    isBlinking: false,
    blinkDuration: 0,
    trailTimer: 0,
    bubbleTimer: 0,
    waterTimer: 0,
  };
}

/**
 * Updates eye tracking, natural blinking, and damped spring squash & stretch.
 */
export function updateBallExpressions(ball, dt) {
  // Smoothly track movement direction with eyes
  const targetLookX = Math.max(-1, Math.min(1, ball.vx / 260));
  const targetLookY = Math.max(-1, Math.min(1, ball.vy / 420));
  ball.eyeLookX += (targetLookX - ball.eyeLookX) * Math.min(1, dt * 11);
  ball.eyeLookY += (targetLookY - ball.eyeLookY) * Math.min(1, dt * 11);

  // Periodic natural blinking
  if (ball.isBlinking) {
    ball.blinkDuration -= dt;
    if (ball.blinkDuration <= 0) {
      ball.isBlinking = false;
      ball.blinkTimer = 2.4 + Math.random() * 2.8;
    }
  } else {
    ball.blinkTimer -= dt;
    if (ball.blinkTimer <= 0) {
      ball.isBlinking = true;
      ball.blinkDuration = 0.14;
    }
  }

  // Damped spring squish & stretch when jumping/falling
  const absVy = Math.abs(ball.vy);
  let targetSX = 1;
  let targetSY = 1;
  if (!ball.onGround && !ball.inWater && absVy > 110) {
    const stretch = Math.min(0.24, (absVy - 110) / 2200);
    targetSX = 1 - stretch * 0.7;
    targetSY = 1 + stretch;
  }

  const stiffness = 175;
  const damping = 13;
  ball.squashVx += ((targetSX - ball.squashX) * stiffness - ball.squashVx * damping) * dt;
  ball.squashVy += ((targetSY - ball.squashY) * stiffness - ball.squashVy * damping) * dt;
  ball.squashX += ball.squashVx * dt;
  ball.squashY += ball.squashVy * dt;
}
