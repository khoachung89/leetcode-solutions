/**
 * @param {number[]} robots
 * @param {number[]} distance
 * @param {number[]} walls
 * @return {number}
 */
var maxWalls = function (robots, distance, walls) {
  const n = robots.length;
  const order = [...robots.keys()].sort((i, j) => robots[i] - robots[j]);
  const pos = order.map((i) => robots[i]);
  const dist = order.map((i) => distance[i]);
  const ws = walls.slice().sort((a, b) => a - b);

  const lowerBound = (x) => {
    let lo = 0, hi = ws.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ws[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const count = (lo, hi) => (lo > hi ? 0 : lowerBound(hi + 1) - lowerBound(lo));

  // walls standing on a robot are always destroyed
  let onRobot = 0;
  for (const p of pos) onRobot += count(p, p);
  // shot ranges that leave the robot, cut at the neighbouring robots
  const left = [], right = [];
  for (let i = 0; i < n; i++) {
    const loBound = i > 0 ? pos[i - 1] + 1 : -Infinity;
    const hiBound = i < n - 1 ? pos[i + 1] - 1 : Infinity;
    left.push([Math.max(pos[i] - dist[i], loBound), pos[i] - 1]);
    right.push([pos[i] + 1, Math.min(pos[i] + dist[i], hiBound)]);
  }

  // fl / fr: best walls in the gaps left of robot i when it shoots left / right
  let fl = count(left[0][0], left[0][1]), fr = 0;
  for (let i = 1; i < n; i++) {
    const [rLo, rHi] = right[i - 1];
    const [lLo, lHi] = left[i];
    const both = count(rLo, rHi) + count(lLo, lHi) - count(Math.max(rLo, lLo), Math.min(rHi, lHi));
    const nl = Math.max(fl + count(lLo, lHi), fr + both);
    const nr = Math.max(fl, fr + count(rLo, rHi));
    fl = nl;
    fr = nr;
  }
  return Math.max(fl, fr + count(right[n - 1][0], right[n - 1][1])) + onRobot;
};

module.exports = { maxWalls };
