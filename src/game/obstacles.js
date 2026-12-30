/**
 * Modular patrolling obstacle system for Zen Bounce.
 * Supports horizontal patrollers (hedgehog, golem), vertical floaters (cloud),
 * and rotating obstacles (wheel).
 */

export function createObstacles(levelObstacles = []) {
  return levelObstacles.map((o, i) => ({
    type: o.type,
    x: o.x,
    y: o.y,
    minX: o.minX ?? o.x,
    maxX: o.maxX ?? o.x,
    minY: o.minY ?? o.y,
    maxY: o.maxY ?? o.y,
    speed: o.speed ?? 55,
    dir: o.dir ?? 1,
    vyDir: 1,
    radius: o.radius ?? (o.type === 'wheel' ? 28 : o.type === 'cloud' ? 24 : 22),
    phase: i * 1.3,
    angle: 0,
  }));
}

export function updateObstacles(obstacles, dt) {
  obstacles.forEach((obs) => {
    if (obs.type === 'hedgehog' || obs.type === 'golem') {
      obs.x += obs.speed * obs.dir * dt;
      if (obs.x >= obs.maxX) {
        obs.x = obs.maxX;
        obs.dir = -1;
      } else if (obs.x <= obs.minX) {
        obs.x = obs.minX;
        obs.dir = 1;
      }
    } else if (obs.type === 'cloud') {
      obs.y += obs.speed * obs.vyDir * dt;
      if (obs.y >= obs.maxY) {
        obs.y = obs.maxY;
        obs.vyDir = -1;
      } else if (obs.y <= obs.minY) {
        obs.y = obs.minY;
        obs.vyDir = 1;
      }
    } else if (obs.type === 'wheel') {
      obs.angle += (obs.speed * 0.035) * dt;
      if (obs.maxX > obs.minX) {
        obs.x += obs.speed * obs.dir * dt;
        if (obs.x >= obs.maxX) {
          obs.x = obs.maxX;
          obs.dir = -1;
        } else if (obs.x <= obs.minX) {
          obs.x = obs.minX;
          obs.dir = 1;
        }
      }
    }
  });
}

export function checkObstacleCollision(ball, obstacles) {
  for (const obs of obstacles) {
    // Center of ground patrollers is slightly above their ground y anchor
    const cy = obs.type === 'hedgehog' ? obs.y - 18 : obs.type === 'golem' ? obs.y - 24 : obs.y;
    const dist = Math.hypot(ball.x - obs.x, ball.y - cy);
    if (dist < ball.radius + obs.radius - 4) {
      return obs;
    }
  }
  return null;
}
