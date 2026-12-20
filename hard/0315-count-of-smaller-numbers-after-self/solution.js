/**
 * @param {number[]} nums
 * @return {number[]}
 */
var countSmaller = function (nums) {
  // Compress values to ranks 1..m so a Fenwick tree can count them.
  const sorted = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map();
  sorted.forEach((v, i) => rank.set(v, i + 1));
  const m = sorted.length;
  const tree = new Array(m + 1).fill(0); // tree counts the values already seen (to the right)

  const add = (i) => {
    for (; i <= m; i += i & -i) tree[i]++;
  };
  const countUpto = (i) => {
    let total = 0;
    for (; i > 0; i -= i & -i) total += tree[i];
    return total;
  };

  const result = new Array(nums.length).fill(0);
  for (let i = nums.length - 1; i >= 0; i--) {
    // walk from the right
    const r = rank.get(nums[i]);
    result[i] = countUpto(r - 1); // strictly smaller values seen so far
    add(r);
  }
  return result;
};

module.exports = { countSmaller };
