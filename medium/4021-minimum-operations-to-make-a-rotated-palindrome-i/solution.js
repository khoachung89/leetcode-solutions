/**
 * @param {string} s
 * @return {number}
 */
var minOperations = function (s) {
  const n = s.length;
  const codes = Array.from(s, (c) => c.charCodeAt(0) - 97);
  // Cheapest way to make two letters equal: raise the smaller one in cyclic order.
  const pairCost = (a, b) => Math.min((a - b + 26) % 26, (b - a + 26) % 26);
  let best = Infinity;
  for (let r = 0; r < n; r++) {
    // r left rotations: the string starts at index r.
    let cost = r;
    if (cost >= best) break;
    for (let i = 0; i < n >> 1 && cost < best; i++) {
      cost += pairCost(codes[(r + i) % n], codes[(r + n - 1 - i) % n]);
    }
    best = Math.min(best, cost);
  }
  return best;
};

module.exports = { minOperations };
