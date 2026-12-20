/**
 * @param {number} n
 * @param {number[]} left
 * @param {number[]} right
 * @return {number}
 */
var getLastMoment = function (n, left, right) {
  // Meeting and turning around is the same as passing through, so each ant walks straight off.
  let last = 0;
  for (const p of left) last = Math.max(last, p);
  for (const p of right) last = Math.max(last, n - p);
  return last;
};

module.exports = { getLastMoment };
