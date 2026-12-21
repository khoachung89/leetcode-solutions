/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfEncryptedInt = function (nums) {
  let total = 0;
  for (let x of nums) {
    let biggest = 0, ones = 0;
    while (x > 0) {
      biggest = Math.max(biggest, x % 10);
      ones = ones * 10 + 1; // 1, 11, 111, ...
      x = Math.floor(x / 10);
    }
    total += biggest * ones;
  }
  return total;
};

module.exports = { sumOfEncryptedInt };
