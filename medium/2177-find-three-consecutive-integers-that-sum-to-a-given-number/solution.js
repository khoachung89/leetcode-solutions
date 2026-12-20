/**
 * @param {number} num
 * @return {number[]}
 */
var sumOfThree = function (num) {
  // (x - 1) + x + (x + 1) = 3x, so num must be a multiple of 3.
  if (num % 3 !== 0) return [];
  const x = num / 3;
  return [x - 1, x, x + 1];
};

module.exports = { sumOfThree };
