/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function (nums) {
  const n = nums.length;
  const answer = new Array(n).fill(1);
  // Pass 1: answer[i] = product of everything left of i.
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    answer[i] = prefix;
    prefix *= nums[i];
  }
  // Pass 2: multiply in the product of everything right of i.
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    answer[i] *= suffix;
    suffix *= nums[i];
  }
  // Turn any -0 into 0 so the output reads as plain integers.
  return answer.map((x) => x + 0);
};

module.exports = { productExceptSelf };
