// Packs a point into one number. Positions stay within +-10^5, so the key is unique and exact.
const key = (x, y) => (x + 200000) * 400001 + (y + 200000);

/**
 * @param {number[]} commands
 * @param {number[][]} obstacles
 * @return {number}
 */
var robotSim = function (commands, obstacles) {
  const blocked = new Set(obstacles.map(([x, y]) => key(x, y)));
  const dx = [0, 1, 0, -1]; // north, east, south, west
  const dy = [1, 0, -1, 0];
  let x = 0;
  let y = 0;
  let d = 0;
  let best = 0;
  for (const c of commands) {
    if (c === -2) d = (d + 3) % 4; // turn left
    else if (c === -1) d = (d + 1) % 4; // turn right
    else {
      for (let s = 0; s < c; s++) {
        const nx = x + dx[d];
        const ny = y + dy[d];
        if (blocked.has(key(nx, ny))) break; // stop in front of the obstacle
        x = nx;
        y = ny;
      }
      best = Math.max(best, x * x + y * y);
    }
  }
  return best;
};

module.exports = { robotSim };
