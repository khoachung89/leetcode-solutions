/**
 * @param {number[]} nums
 * @return {number}
 */
var triangularSum = function (nums) {
  const row = nums.slice();
  // Each round the row shrinks by one; overwrite it in place.
  for (let length = row.length - 1; length > 0; length--) {
    for (let i = 0; i < length; i++) row[i] = (row[i] + row[i + 1]) % 10;
  }
  return row[0];
};

module.exports = { triangularSum };
