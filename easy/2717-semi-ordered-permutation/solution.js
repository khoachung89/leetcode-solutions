/**
 * @param {number[]} nums
 * @return {number}
 */
var semiOrderedPermutation = function (nums) {
  const n = nums.length;
  const i = nums.indexOf(1); // 1 moves left i times
  const j = nums.indexOf(n); // n moves right n - 1 - j times
  let moves = i + (n - 1 - j);
  if (i > j) moves--; // they pass each other with a single shared swap
  return moves;
};

module.exports = { semiOrderedPermutation };
