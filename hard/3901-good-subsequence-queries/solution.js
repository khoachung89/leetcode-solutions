const gcd = (a, b) => {
  while (b) [a, b] = [b, a % b];
  return a;
};

/**
 * @param {number[]} nums
 * @param {number} p
 * @param {number[][]} queries
 * @return {number}
 */
var countGoodSubseq = function (nums, p, queries) {
  const n = nums.length;
  nums = nums.slice();
  let size = 1;
  while (size < n) size *= 2;
  // gcd segment tree over the multiples of p (other values count as 0, the gcd identity)
  const tree = new Array(2 * size).fill(0);
  let multiples = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] % p === 0) {
      tree[size + i] = nums[i];
      multiples++;
    }
  }
  for (let i = size - 1; i > 0; i--) tree[i] = gcd(tree[2 * i], tree[2 * i + 1]);

  const good = () => {
    if (multiples === 0 || tree[1] !== p) return false;
    if (multiples < n) return true; // take every multiple of p
    // all n values are multiples with gcd p; for n >= 8 leaving one out keeps gcd p
    // (otherwise n - 1 pairwise coprime factors > 1 would divide one value <= 5 * 10^4)
    if (n >= 8) return true;
    for (let skip = 0; skip < n; skip++) {
      let g = 0;
      for (let j = 0; j < n; j++) if (j !== skip) g = gcd(g, nums[j]);
      if (g === p) return true;
    }
    return false;
  };

  let answer = 0;
  for (const [ind, val] of queries) {
    if (nums[ind] % p === 0) multiples--;
    nums[ind] = val;
    if (val % p === 0) multiples++;
    let i = size + ind;
    tree[i] = val % p === 0 ? val : 0;
    for (i >>= 1; i > 0; i >>= 1) tree[i] = gcd(tree[2 * i], tree[2 * i + 1]);
    if (good()) answer++;
  }
  return answer;
};

module.exports = { countGoodSubseq };
