/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var canMakeEqual = function (nums, k) {
  const n = nums.length;
  for (const target of [1, -1]) {
    const arr = nums.slice();
    let ops = 0;
    for (let i = 0; i < n - 1; i++) {
      if (arr[i] !== target) {
        // the only way left to fix position i is to flip the pair (i, i+1)
        arr[i] = -arr[i];
        arr[i + 1] = -arr[i + 1];
        ops++;
      }
    }
    if (arr[n - 1] === target && ops <= k) return true;
  }
  return false;
};

module.exports = { canMakeEqual };
