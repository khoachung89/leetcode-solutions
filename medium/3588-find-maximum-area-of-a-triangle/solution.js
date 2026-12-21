/**
 * @param {number[][]} coords
 * @return {number}
 */
var maxArea = function (coords) {
  // a side lies on a line where coordinate `axis` is constant;
  // the widest such side times the farthest point from that line
  const bestWithSideOn = (axis) => {
    const other = 1 - axis;
    const lo = new Map(), hi = new Map();
    let farLo = Infinity, farHi = -Infinity;
    for (const p of coords) {
      const key = p[axis], val = p[other];
      farLo = Math.min(farLo, key);
      farHi = Math.max(farHi, key);
      if (!lo.has(key) || val < lo.get(key)) lo.set(key, val);
      if (!hi.has(key) || val > hi.get(key)) hi.set(key, val);
    }
    let best = 0;
    for (const [key, low] of lo) {
      const base = hi.get(key) - low;
      const height = Math.max(key - farLo, farHi - key);
      best = Math.max(best, base * height);
    }
    return best;
  };
  const ans = Math.max(bestWithSideOn(0), bestWithSideOn(1));
  return ans > 0 ? ans : -1;
};

module.exports = { maxArea };
