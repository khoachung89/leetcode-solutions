/**
 * @param {number[]} nums
 * @return {boolean}
 */
var gcdSort = function (nums) {
  const limit = Math.max(...nums);
  // smallest prime factor sieve
  const spf = new Int32Array(limit + 1);
  for (let i = 0; i <= limit; i++) spf[i] = i;
  for (let i = 2; i * i <= limit; i++) {
    if (spf[i] !== i) continue;
    for (let j = i * i; j <= limit; j += i) if (spf[j] === j) spf[j] = i;
  }

  // union-find over values; each number joins the sets of its prime factors
  const parent = new Int32Array(limit + 1);
  for (let i = 0; i <= limit; i++) parent[i] = i;
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };

  for (const x of nums) {
    let v = x;
    while (v > 1) {
      const p = spf[v];
      parent[find(p)] = find(x);
      while (v % p === 0) v /= p;
    }
  }

  // every value must be able to reach the slot it occupies in sorted order
  const sorted = [...nums].sort((a, b) => a - b);
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== sorted[i] && find(nums[i]) !== find(sorted[i])) return false;
  }
  return true;
};

module.exports = { gcdSort };
