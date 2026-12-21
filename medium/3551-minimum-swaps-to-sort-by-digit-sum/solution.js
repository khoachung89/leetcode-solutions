/**
 * @param {number[]} nums
 * @return {number}
 */
var minSwaps = function (nums) {
  const digitSum = (x) => {
    let s = 0;
    while (x > 0) {
      s += x % 10;
      x = Math.floor(x / 10);
    }
    return s;
  };
  const n = nums.length;
  const key = nums.map(digitSum);
  // order[j] = index in nums of the element that must end up at position j
  const order = [...Array(n).keys()].sort((a, b) => key[a] - key[b] || nums[a] - nums[b]);
  const seen = new Array(n).fill(false);
  let swaps = 0;
  for (let start = 0; start < n; start++) {
    if (seen[start]) continue;
    let length = 0;
    for (let j = start; !seen[j]; j = order[j]) {
      seen[j] = true;
      length++;
    }
    swaps += length - 1; // a cycle of length L needs L - 1 swaps
  }
  return swaps;
};

module.exports = { minSwaps };
