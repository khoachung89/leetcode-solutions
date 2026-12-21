/**
 * @param {number[]} nums
 * @param {number} goal
 * @param {number} k
 * @return {number}
 */
var distantSubarrays = function (nums, goal, k) {
  const n = nums.length;
  if (k === 0) return (n * (n + 1)) / 2; // every subarray is at distance >= 0
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  const vals = [...new Set(prefix)].sort((a, b) => a - b);
  const m = vals.length;
  const tree = new Int32Array(m + 1);
  const lowerBound = (x) => {
    let lo = 0, hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (vals[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const upperBound = (x) => {
    let lo = 0, hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (vals[mid] <= x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const add = (i) => {
    for (i++; i <= m; i += i & -i) tree[i]++;
  };
  const below = (i) => { // how many inserted prefixes have rank < i
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const high = goal + k, low = goal - k;
  let ans = 0, inserted = 0;
  for (const p of prefix) {
    ans += below(upperBound(p - high)); // earlier q <= p - high
    ans += inserted - below(lowerBound(p - low)); // earlier q >= p - low
    add(lowerBound(p));
    inserted++;
  }
  return ans;
};

module.exports = { distantSubarrays };
