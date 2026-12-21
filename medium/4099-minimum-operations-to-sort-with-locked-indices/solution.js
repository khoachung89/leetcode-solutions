/**
 * @param {number[]} nums
 * @param {number[]} locked
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, locked, k) {
  const n = nums.length;
  // A locked index may stay locked only if it holds its value and the prefix up to it is 1..i+1.
  let need = 0;
  let prefixMax = 0;
  for (let i = 0; i < n; i++) {
    prefixMax = Math.max(prefixMax, nums[i]);
    if (locked[i] === 1 && !(nums[i] === i + 1 && prefixMax === i + 1)) need++;
  }
  if (need > k) return -1;
  // Adjacent swaps needed = number of inversions (Fenwick tree, scanning right to left).
  const tree = new Array(n + 1).fill(0);
  let inversions = 0;
  for (let i = n - 1; i >= 0; i--) {
    for (let v = nums[i] - 1; v > 0; v -= v & -v) inversions += tree[v];
    for (let v = nums[i]; v <= n; v += v & -v) tree[v]++;
  }
  return inversions + need;
};

module.exports = { minOperations };
