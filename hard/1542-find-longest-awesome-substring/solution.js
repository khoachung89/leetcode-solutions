/**
 * @param {string} s
 * @return {number}
 */
var longestAwesome = function (s) {
  // first[mask] = earliest prefix index whose digit-parity mask is `mask`
  const first = new Int32Array(1024).fill(-1);
  first[0] = 0;
  let mask = 0;
  let best = 0;
  for (let i = 1; i <= s.length; i++) {
    mask ^= 1 << (s.charCodeAt(i - 1) - 48);
    if (first[mask] !== -1) best = Math.max(best, i - first[mask]);
    else first[mask] = i;
    for (let d = 0; d < 10; d++) {
      const j = first[mask ^ (1 << d)];
      if (j !== -1) best = Math.max(best, i - j);
    }
  }
  return best;
};

module.exports = { longestAwesome };
