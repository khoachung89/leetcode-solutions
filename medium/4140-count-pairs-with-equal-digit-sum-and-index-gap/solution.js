/**
 * @param {number[]} nums
 * @param {number} d
 * @return {number}
 */
var countPairs = function (nums, d) {
  const digitSum = (x) => {
    let s = 0;
    while (x > 0) { s += x % 10; x = Math.floor(x / 10); }
    return s;
  };
  const sums = nums.map(digitSum);
  const seen = new Array(82).fill(0); // digit sum -> count among indices <= j - d
  let total = 0;
  for (let j = 0; j < nums.length; j++) {
    if (j - d >= 0) seen[sums[j - d]]++;
    total += seen[sums[j]];
  }
  return total;
};

module.exports = { countPairs };
