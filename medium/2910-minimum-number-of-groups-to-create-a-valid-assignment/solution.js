/**
 * @param {number[]} balls
 * @return {number}
 */
var minGroupsForValidAssignment = function (balls) {
  const cnt = new Map();
  for (const x of balls) cnt.set(x, (cnt.get(x) || 0) + 1);
  const freqs = [...cnt.values()];
  let minF = Infinity;
  for (const f of freqs) minF = Math.min(minF, f);
  for (let k = minF; k >= 1; k--) {
    // k = the smaller of the two allowed sizes
    let total = 0;
    let ok = true;
    for (const f of freqs) {
      const g = Math.ceil(f / (k + 1)); // fewest groups of size at most k + 1
      if (g * k > f) { ok = false; break; } // f cannot be cut into g parts of size k or k + 1
      total += g;
    }
    if (ok) return total;
  }
  return balls.length; // not reached: k = 1 always works
};

module.exports = { minGroupsForValidAssignment };
