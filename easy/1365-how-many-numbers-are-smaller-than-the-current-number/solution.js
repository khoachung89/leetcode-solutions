/**
 * @param {number[]} nums
 * @return {number[]}
 */
var smallerNumbersThanCurrent = function (nums) {
  // Values are 0..100: count each value, then prefix sums give
  // how many values are strictly smaller than v.
  const count = new Array(102).fill(0);
  for (const x of nums) count[x + 1]++;
  for (let v = 1; v < 102; v++) count[v] += count[v - 1];
  return nums.map((x) => count[x]);
};

module.exports = { smallerNumbersThanCurrent };
