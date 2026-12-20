/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canTraverseAllPairs = function (nums) {
  const n = nums.length;
  if (n === 1) return true;
  if (nums.includes(1)) return false; // 1 shares no factor with anything
  let limit = 0;
  for (const x of nums) limit = Math.max(limit, x);
  const spf = new Int32Array(limit + 1); // smallest prime factor
  for (let i = 0; i <= limit; i++) spf[i] = i;
  for (let i = 2; i * i <= limit; i++) {
    if (spf[i] !== i) continue;
    for (let j = i * i; j <= limit; j += i) if (spf[j] === j) spf[j] = i;
  }
  // nodes 0..n-1 are indices, n + p is the prime p
  const parent = new Int32Array(n + limit + 1);
  for (let i = 0; i < parent.length; i++) parent[i] = i;
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (let idx = 0; idx < n; idx++) {
    let x = nums[idx];
    while (x > 1) {
      const p = spf[x];
      const a = find(idx), b = find(n + p);
      if (a !== b) parent[b] = a;
      while (x % p === 0) x /= p;
    }
  }
  const root = find(0);
  for (let i = 1; i < n; i++) if (find(i) !== root) return false;
  return true;
};

module.exports = { canTraverseAllPairs };
