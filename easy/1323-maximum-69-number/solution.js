/**
 * @param {number} num
 * @return {number}
 */
var maximum69Number = function (num) {
  // Turning the most significant 6 into a 9 gives the largest gain.
  let place = 1, best = -1;
  for (let n = num; n > 0; n = Math.floor(n / 10)) {
    if (n % 10 === 6) best = place; // keeps the highest 6 seen so far
    place *= 10;
  }
  return best > 0 ? num + 3 * best : num;
};

module.exports = { maximum69Number };
