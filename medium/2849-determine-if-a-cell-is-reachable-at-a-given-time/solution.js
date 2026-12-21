/**
 * @param {number} sx
 * @param {number} sy
 * @param {number} fx
 * @param {number} fy
 * @param {number} t
 * @return {boolean}
 */
var isReachableAtTime = function (sx, sy, fx, fy, t) {
  // With diagonal moves the shortest walk takes the Chebyshev distance.
  const d = Math.max(Math.abs(fx - sx), Math.abs(fy - sy));
  // we must move every second; after exactly 1 second we cannot be back
  if (d === 0) return t !== 1;
  return t >= d;
};

module.exports = { isReachableAtTime };
