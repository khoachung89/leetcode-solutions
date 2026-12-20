/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumGap = function (nums) {
  const n = nums.length;
  if (n < 2) return 0;
  let lo = Infinity;
  let hi = -Infinity;
  for (const x of nums) {
    if (x < lo) lo = x;
    if (x > hi) hi = x;
  }
  if (lo === hi) return 0;
  // Buckets of width <= the smallest possible maximum gap: the answer spans buckets.
  const size = Math.max(1, Math.floor((hi - lo) / (n - 1)));
  const count = Math.floor((hi - lo) / size) + 1;
  const bmin = new Array(count).fill(Infinity);
  const bmax = new Array(count).fill(-Infinity);
  for (const x of nums) {
    const b = Math.floor((x - lo) / size);
    if (x < bmin[b]) bmin[b] = x;
    if (x > bmax[b]) bmax[b] = x;
  }
  let best = 0;
  let prev = lo; // largest value seen in earlier buckets
  for (let b = 0; b < count; b++) {
    if (bmin[b] === Infinity) continue;
    best = Math.max(best, bmin[b] - prev);
    prev = bmax[b];
  }
  return best;
};

module.exports = { maximumGap };
