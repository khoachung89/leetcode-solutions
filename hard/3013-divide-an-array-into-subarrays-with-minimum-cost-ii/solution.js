/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} dist
 * @return {number}
 */
var minimumCost = function (nums, k, dist) {
  const n = nums.length;
  const m = n - 1; // candidates are indexes 1..n-1
  const idx = [];
  for (let i = 1; i < n; i++) idx.push(i);
  idx.sort((p, q) => nums[p] - nums[q] || p - q);
  const rank = new Array(n).fill(0);
  idx.forEach((i, r) => (rank[i] = r + 1));
  // Fenwick trees over ranks: how many window values, and their sum
  const cnt = new Array(m + 1).fill(0);
  const tot = new Array(m + 1).fill(0);
  const update = (i, sign) => {
    for (let r = rank[i]; r <= m; r += r & -r) {
      cnt[r] += sign;
      tot[r] += sign * nums[i];
    }
  };
  let log = 1;
  while (log * 2 <= m) log *= 2;
  // sum of the t smallest values in the window (ranks are unique)
  const smallestSum = (t) => {
    let pos = 0, acc = 0;
    for (let step = log; step; step >>= 1) {
      if (pos + step <= m && cnt[pos + step] < t) {
        pos += step;
        t -= cnt[pos];
        acc += tot[pos];
      }
    }
    return acc + nums[idx[pos]]; // the element of rank pos + 1
  };
  const need = k - 1;
  for (let i = 1; i <= Math.min(dist + 1, m); i++) update(i, 1);
  let best = smallestSum(need);
  for (let start = 2; start + dist <= m; start++) {
    update(start - 1, -1);
    update(start + dist, 1);
    best = Math.min(best, smallestSum(need));
  }
  return nums[0] + best;
};

module.exports = { minimumCost };
