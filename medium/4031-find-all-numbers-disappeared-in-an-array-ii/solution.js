/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number[][]}
 */
var findDisappearedNumbers = function (nums, lower, upper) {
  const present = new Uint8Array(upper + 2);
  for (const x of nums) if (x <= upper) present[x] = 1;
  const result = [];
  let x = lower;
  while (x <= upper) {
    if (present[x]) {
      x++;
      continue;
    }
    const begin = x;
    while (x <= upper && !present[x]) x++;
    result.push([begin, x - 1]);
  }
  return result;
};

module.exports = { findDisappearedNumbers };
