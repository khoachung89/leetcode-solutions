/**
 * @param {string} ring
 * @param {string} key
 * @return {number}
 */
var findRotateSteps = function (ring, key) {
  const n = ring.length;
  const positions = new Map();
  for (let i = 0; i < n; i++) {
    if (!positions.has(ring[i])) positions.set(ring[i], []);
    positions.get(ring[i]).push(i);
  }

  // cost[k] = fewest rotations to have spelled the key so far with ring
  // position prev[k] at 12 o'clock. Before any letter, only position 0 is there.
  let prev = [0];
  let cost = [0];
  for (const ch of key) {
    const cur = positions.get(ch);
    const nextCost = cur.map((j) => {
      let best = Infinity;
      for (let k = 0; k < prev.length; k++) {
        const d = Math.abs(prev[k] - j);
        best = Math.min(best, cost[k] + Math.min(d, n - d)); // turn the shorter way round
      }
      return best;
    });
    prev = cur;
    cost = nextCost;
  }
  return Math.min(...cost) + key.length; // one button press per letter
};

module.exports = { findRotateSteps };
