/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSumMinProduct = function (nums) {
  const n = nums.length;
  const prefix = new Array(n + 1).fill(0); // sums stay below 2^53
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
  let best = 0n; // the product can pass 2^53 (and 2^63), so use BigInt
  const stack = []; // indexes with strictly increasing values
  for (let i = 0; i <= n; i++) {
    const cur = i < n ? nums[i] : 0; // sentinel 0 flushes the stack
    while (stack.length && nums[stack[stack.length - 1]] >= cur) {
      const k = stack.pop();
      // nums[k] is the minimum of the widest window (left, i - 1)
      const left = stack.length ? stack[stack.length - 1] + 1 : 0;
      const product = BigInt(nums[k]) * BigInt(prefix[i] - prefix[left]);
      if (product > best) best = product;
    }
    stack.push(i);
  }
  return Number(best % 1000000007n);
};

module.exports = { maxSumMinProduct };
