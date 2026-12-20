/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var orderlyQueue = function (s, k) {
  if (k === 1) {
    // Only rotations are reachable: take the smallest one.
    let best = s;
    for (let i = 1; i < s.length; i++) {
      const rot = s.slice(i) + s.slice(0, i);
      if (rot < best) best = rot;
    }
    return best;
  }
  // With k >= 2 any two neighbours can be swapped, so every permutation is reachable.
  return s.split("").sort().join("");
};

module.exports = { orderlyQueue };
