/**
 * @param {number[]} nums
 * @return {number}
 */
var minStartValue = function (nums) {
  let running = 0;
  let lowest = 0; // smallest prefix sum seen, counting the empty prefix
  for (const x of nums) {
    running += x;
    lowest = Math.min(lowest, running);
  }
  return 1 - lowest;
};

module.exports = { minStartValue };
