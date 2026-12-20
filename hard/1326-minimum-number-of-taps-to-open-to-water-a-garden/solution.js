/**
 * @param {number} n
 * @param {number[]} ranges
 * @return {number}
 */
var minTaps = function (n, ranges) {
  // reach[l] = furthest right end of any tap whose watered interval starts at l.
  const reach = new Array(n + 1).fill(0);
  for (let i = 0; i <= n; i++) {
    const left = Math.max(0, i - ranges[i]), right = Math.min(n, i + ranges[i]);
    reach[left] = Math.max(reach[left], right);
  }
  // Jump Game II: each tap opened extends the watered prefix [0, end].
  let taps = 0, end = 0, far = 0;
  for (let i = 0; i < n; i++) {
    far = Math.max(far, reach[i]);
    if (i === end) {
      // the current prefix is used up; open the best tap seen
      if (far <= i) return -1; // nothing covers the stretch just after i
      taps++;
      end = far;
    }
  }
  return taps;
};

module.exports = { minTaps };
