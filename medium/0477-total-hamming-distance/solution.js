/**
 * @param {number[]} nums
 * @return {number}
 */
var totalHammingDistance = function (nums) {
  const n = nums.length;
  let total = 0;
  for (let bit = 0; bit < 32; bit++) {
    let ones = 0;
    for (const x of nums) ones += (x >>> bit) & 1;
    total += ones * (n - ones); // each (one, zero) pair differs in this bit
  }
  return total;
};

module.exports = { totalHammingDistance };
