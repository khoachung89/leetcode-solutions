/**
 * @param {number[]} nums
 * @return {boolean}
 */
var increasingTriplet = function (nums) {
  let first = Infinity;
  let second = Infinity;
  for (const x of nums) {
    if (x <= first) first = x; // smallest value seen so far
    else if (x <= second) second = x; // smallest value that has something smaller before it
    else return true; // x > second > (some earlier) first
  }
  return false;
};

module.exports = { increasingTriplet };
