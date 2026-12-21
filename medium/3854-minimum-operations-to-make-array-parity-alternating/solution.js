/**
 * @param {number[]} nums
 * @return {number[]}
 */
var makeParityAlternating = function (nums) {
  const n = nums.length;
  const fits = (x, i, start) => (x & 1) === (start ^ (i & 1));
  const costs = [0, 1].map((start) => {
    let c = 0;
    for (let i = 0; i < n; i++) if (!fits(nums[i], i, start)) c++;
    return c;
  });
  const best = Math.min(costs[0], costs[1]);
  let bestRange = Infinity;
  for (const start of [0, 1]) {
    if (costs[start] !== best) continue;
    // Candidate values: the element itself, or x - 1 / x + 1 when it must change.
    const vals = [];
    const owners = [];
    for (let i = 0; i < n; i++) {
      const x = nums[i];
      if (fits(x, i, start)) {
        vals.push(x);
        owners.push(i);
      } else {
        vals.push(x - 1, x + 1);
        owners.push(i, i);
      }
    }
    const order = vals.map((_, idx) => idx).sort((a, b) => vals[a] - vals[b]);
    const count = new Array(n).fill(0);
    let covered = 0;
    let left = 0;
    for (const idx of order) {
      if (count[owners[idx]]++ === 0) covered++;
      while (covered === n) {
        const lo = order[left];
        bestRange = Math.min(bestRange, vals[idx] - vals[lo]);
        if (--count[owners[lo]] === 0) covered--;
        left++;
      }
    }
  }
  return [best, bestRange];
};

module.exports = { makeParityAlternating };
