/**
 * @param {number[]} nums
 * @return {number}
 */
var returnToBoundaryCount = function (nums) {
  let position = 0;
  let returns = 0;
  for (const step of nums) {
    position += step;
    if (position === 0) returns++; // back on the boundary after this move
  }
  return returns;
};

module.exports = { returnToBoundaryCount };
