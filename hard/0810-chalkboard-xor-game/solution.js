/**
 * @param {number[]} nums
 * @return {boolean}
 */
var xorGame = function (nums) {
  // Alice wins at once if the XOR is already 0; otherwise she wins exactly when the count is even.
  const x = nums.reduce((a, b) => a ^ b, 0);
  return x === 0 || nums.length % 2 === 0;
};

module.exports = { xorGame };
