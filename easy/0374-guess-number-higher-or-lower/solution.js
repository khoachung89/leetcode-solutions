/**
 * Forward declaration of the guess API (the test harness defines it as a global, as LeetCode does):
 * @param {number} num your guess
 * @return {number} -1 if num is higher than the picked number, 1 if it is lower, 0 if it is the pick
 * var guess = function (num) { ... };
 */

/**
 * @param {number} n
 * @return {number}
 */
var guessNumber = function (n) {
  let lo = 1;
  let hi = n; // the pick is always inside [lo, hi]
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const answer = guess(mid);
    if (answer === 0) return mid;
    if (answer < 0) hi = mid - 1; // mid is too high
    else lo = mid + 1; // mid is too low
  }
  return -1; // unreachable when 1 <= pick <= n
};

module.exports = { guessNumber };
