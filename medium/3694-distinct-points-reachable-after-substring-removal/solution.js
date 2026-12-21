/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var distinctPoints = function (s, k) {
  const sx = { U: 0, D: 0, L: -1, R: 1 };
  const sy = { U: 1, D: -1, L: 0, R: 0 };
  // The end point is (total move) - (move of the removed window),
  // so count the distinct moves of all windows of length k.
  const width = 2 * k + 1;
  let dx = 0, dy = 0;
  for (let i = 0; i < k; i++) {
    dx += sx[s[i]];
    dy += sy[s[i]];
  }
  const seen = new Set([(dx + k) * width + (dy + k)]);
  for (let i = k; i < s.length; i++) {
    dx += sx[s[i]] - sx[s[i - k]];
    dy += sy[s[i]] - sy[s[i - k]];
    seen.add((dx + k) * width + (dy + k));
  }
  return seen.size;
};

module.exports = { distinctPoints };
