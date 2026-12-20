/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function (nums) {
  let prev2 = 0; // best total up to house i-2
  let prev1 = 0; // best total up to house i-1
  for (const x of nums) {
    const cur = Math.max(prev1, prev2 + x); // skip house i, or rob it on top of i-2
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
};

module.exports = { rob };
