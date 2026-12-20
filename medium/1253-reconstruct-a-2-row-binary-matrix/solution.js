/**
 * @param {number} upper
 * @param {number} lower
 * @param {number[]} colsum
 * @return {number[][]}
 */
var reconstructMatrix = function (upper, lower, colsum) {
  // A column with sum 2 has no choice: both rows get a 1. Settle those first.
  const twos = colsum.filter((c) => c === 2).length;
  const ones = colsum.filter((c) => c === 1).length;
  let up = upper - twos; // what the upper row still needs from the 1-columns
  const lo = lower - twos;
  if (up < 0 || lo < 0 || up + lo !== ones) return [];
  const n = colsum.length;
  const res = [new Array(n).fill(0), new Array(n).fill(0)];
  for (let j = 0; j < n; j++) {
    if (colsum[j] === 2) res[0][j] = res[1][j] = 1;
    else if (colsum[j] === 1) {
      // any split of the 1-columns works, as long as the counts are right
      if (up > 0) {
        res[0][j] = 1;
        up--;
      } else res[1][j] = 1;
    }
  }
  return res;
};

module.exports = { reconstructMatrix };
