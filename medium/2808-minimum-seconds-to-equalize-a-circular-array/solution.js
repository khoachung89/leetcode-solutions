/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumSeconds = function (nums) {
  const n = nums.length;
  const first = new Map();
  const last = new Map();
  const widest = new Map(); // value -> largest run of other cells between two of its copies
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    if (last.has(v)) {
      widest.set(v, Math.max(widest.get(v), i - last.get(v) - 1));
    } else {
      first.set(v, i);
      widest.set(v, 0);
    }
    last.set(v, i);
  }
  let best = n;
  for (const [v, w] of widest) {
    // Close the circle: the gap from the last copy around to the first.
    const g = Math.max(w, n - last.get(v) + first.get(v) - 1);
    // A gap of g cells fills from both ends, one cell per side per second.
    best = Math.min(best, Math.floor((g + 1) / 2));
  }
  return best;
};

module.exports = { minimumSeconds };
