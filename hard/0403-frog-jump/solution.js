/**
 * @param {number[]} stones
 * @return {boolean}
 */
var canCross = function (stones) {
  const jumps = new Map(); // stone -> set of jump sizes that landed there
  for (const s of stones) jumps.set(s, new Set());
  jumps.get(stones[0]).add(0);
  const last = stones[stones.length - 1];
  for (const s of stones) {
    for (const k of jumps.get(s)) {
      for (let step = k - 1; step <= k + 1; step++) {
        if (step > 0 && jumps.has(s + step)) {
          if (s + step === last) return true;
          jumps.get(s + step).add(step);
        }
      }
    }
  }
  return stones.length === 1;
};

module.exports = { canCross };
