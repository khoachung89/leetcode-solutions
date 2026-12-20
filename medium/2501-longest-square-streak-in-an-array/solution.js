/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSquareStreak = function (nums) {
  const present = new Set(nums);
  let best = 0;
  for (const x of present) {
    let length = 0;
    let cur = x;
    // values stay below 2^53 because the chain stops once cur leaves the set (cur <= 10^5 before squaring)
    while (present.has(cur)) {
      length++;
      cur = cur * cur;
    }
    best = Math.max(best, length);
  }
  return best >= 2 ? best : -1;
};

module.exports = { longestSquareStreak };
