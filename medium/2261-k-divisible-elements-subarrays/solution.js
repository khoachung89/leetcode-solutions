/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} p
 * @return {number}
 */
var countDistinct = function (nums, k, p) {
  // A trie over subarrays: every new trie node is one new distinct subarray.
  const root = new Map();
  let count = 0;
  for (let i = 0; i < nums.length; i++) {
    let node = root;
    let divisible = 0;
    for (let j = i; j < nums.length; j++) {
      if (nums[j] % p === 0 && ++divisible > k) break;
      let child = node.get(nums[j]);
      if (child === undefined) {
        child = new Map();
        node.set(nums[j], child);
        count++;
      }
      node = child;
    }
  }
  return count;
};

module.exports = { countDistinct };
