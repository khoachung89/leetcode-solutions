/**
 * @param {number[]} nums
 * @return {number}
 */
var maxGoodNumber = function (nums) {
  const orders = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  let best = 0;
  for (const order of orders) {
    let value = 0;
    for (const i of order) {
      const x = nums[i];
      // shift left by the bit length of x, then append x's bits
      value = (value << (32 - Math.clz32(x))) | x;
    }
    best = Math.max(best, value);
  }
  return best;
};

module.exports = { maxGoodNumber };
