/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var minAbsoluteDifference = function (nums, x) {
  if (x === 0) return 0;
  const vals = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map(vals.map((v, i) => [v, i + 1])); // 1-based ranks
  const m = vals.length;
  const tree = new Int32Array(m + 1); // Fenwick tree: how many values of each rank are in the set
  let log = 1;
  while (log * 2 <= m) log *= 2;
  const add = (i) => {
    for (; i <= m; i += i & -i) tree[i]++;
  };
  const prefix = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const kth = (k) => {
    // Smallest rank whose prefix count reaches k (binary lifting).
    let pos = 0;
    for (let step = log; step > 0; step >>= 1) {
      if (pos + step <= m && tree[pos + step] < k) {
        pos += step;
        k -= tree[pos];
      }
    }
    return pos + 1;
  };
  let best = Infinity;
  let size = 0;
  for (let j = x; j < nums.length; j++) {
    add(rank.get(nums[j - x])); // every index <= j - x is now allowed
    size++;
    const below = prefix(rank.get(nums[j])); // inserted values <= nums[j]
    if (below > 0) best = Math.min(best, nums[j] - vals[kth(below) - 1]);
    if (below < size) best = Math.min(best, vals[kth(below + 1) - 1] - nums[j]); // some inserted value is above nums[j]
    if (best === 0) break;
  }
  return best;
};

module.exports = { minAbsoluteDifference };
