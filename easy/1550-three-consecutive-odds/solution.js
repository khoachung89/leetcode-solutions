/**
 * @param {number[]} arr
 * @return {boolean}
 */
var threeConsecutiveOdds = function (arr) {
  let run = 0; // length of the current run of odd numbers
  for (const x of arr) {
    run = x % 2 !== 0 ? run + 1 : 0;
    if (run === 3) return true;
  }
  return false;
};

module.exports = { threeConsecutiveOdds };
