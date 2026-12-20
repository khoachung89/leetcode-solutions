/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDifference = function (nums) {
  const n = nums.length / 2;
  const total = nums.reduce((s, v) => s + v, 0);

  // byCount[k] = sums of all subsets of `half` with exactly k elements
  const subsetSums = (half) => {
    const byCount = Array.from({ length: n + 1 }, () => []);
    for (let mask = 0; mask < 1 << n; mask++) {
      let s = 0;
      let bits = 0;
      for (let i = 0; i < n; i++) {
        if ((mask >> i) & 1) {
          s += half[i];
          bits++;
        }
      }
      byCount[bits].push(s);
    }
    return byCount;
  };

  const lowerBound = (arr, x) => {
    let lo = 0;
    let hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  const left = subsetSums(nums.slice(0, n));
  const right = subsetSums(nums.slice(n));
  for (const lst of right) lst.sort((a, b) => a - b);

  let best = Infinity;
  for (let k = 0; k <= n; k++) {
    const candidates = right[n - k]; // the first array takes k from the left, n - k from the right
    for (const a of left[k]) {
      // We want a + b as close as possible to total / 2, i.e. 2(a + b) close to total.
      const target = Math.floor((total - 2 * a) / 2);
      const j = lowerBound(candidates, target);
      for (const idx of [j - 1, j]) {
        if (idx >= 0 && idx < candidates.length) {
          const part = a + candidates[idx];
          best = Math.min(best, Math.abs(total - 2 * part));
        }
      }
      if (best === 0) return 0;
    }
  }
  return best;
};

module.exports = { minimumDifference };
