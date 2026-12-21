/**
 * @param {number[]} nums
 * @return {number}
 */
var sumDigitDifferences = function (nums) {
  const n = nums.length;
  const values = nums.slice();
  let total = 0;
  while (values[0] > 0) {
    const count = new Array(10).fill(0);
    for (let i = 0; i < n; i++) {
      count[values[i] % 10]++;
      values[i] = Math.floor(values[i] / 10);
    }
    let pairs = 0;
    for (const c of count) pairs += c * (n - c);
    total += pairs / 2;
  }
  return total;
};

module.exports = { sumDigitDifferences };
