/**
 * @param {number[]} mapping
 * @param {number[]} nums
 * @return {number[]}
 */
var sortJumbled = function (mapping, nums) {
  const mapped = (x) => {
    if (x === 0) return mapping[0];
    let value = 0;
    let place = 1;
    while (x > 0) {
      // rebuild the number digit by digit, lowest first
      value += mapping[x % 10] * place;
      place *= 10;
      x = Math.floor(x / 10);
    }
    return value;
  };
  // Compute each key once; Array.prototype.sort is stable, so ties keep input order.
  const keys = nums.map(mapped);
  const order = nums.map((_, i) => i);
  order.sort((a, b) => keys[a] - keys[b]);
  return order.map((i) => nums[i]);
};

module.exports = { sortJumbled };
