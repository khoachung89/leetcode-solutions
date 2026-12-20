/**
 * @param {number} n
 * @return {number}
 */
var binaryGap = function (n) {
  let best = 0;
  let last = -1; // position of the previous 1 bit, -1 before the first one
  for (let pos = 0; n > 0; pos++, n = Math.floor(n / 2)) {
    if (n % 2 === 1) {
      if (last >= 0) best = Math.max(best, pos - last);
      last = pos;
    }
  }
  return best;
};

module.exports = { binaryGap };
