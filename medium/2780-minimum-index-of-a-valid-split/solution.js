/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumIndex = function (nums) {
  // Boyer-Moore vote finds the dominant value
  let candidate = 0, votes = 0;
  for (const x of nums) {
    if (votes === 0) candidate = x;
    votes += x === candidate ? 1 : -1;
  }
  let total = 0;
  for (const x of nums) if (x === candidate) total++;
  const n = nums.length;
  let left = 0;
  for (let i = 0; i < n - 1; i++) {
    if (nums[i] === candidate) left++;
    const right = total - left;
    if (left * 2 > i + 1 && right * 2 > n - i - 1) return i;
  }
  return -1;
};

module.exports = { minimumIndex };
