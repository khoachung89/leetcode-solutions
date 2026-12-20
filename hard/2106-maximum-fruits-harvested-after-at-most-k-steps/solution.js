/**
 * @param {number[][]} fruits
 * @param {number} startPos
 * @param {number} k
 * @return {number}
 */
var maxTotalFruits = function (fruits, startPos, k) {
  // cover [left, right] from startPos: walk the whole span once,
  // plus the trip from startPos to whichever end is nearer
  const steps = (left, right) => right - left + Math.min(Math.abs(startPos - left), Math.abs(right - startPos));
  let best = 0;
  let window = 0;
  let l = 0;
  for (let r = 0; r < fruits.length; r++) {
    window += fruits[r][1];
    while (l <= r && steps(fruits[l][0], fruits[r][0]) > k) {
      window -= fruits[l][1];
      l++;
    }
    best = Math.max(best, window);
  }
  return best;
};

module.exports = { maxTotalFruits };
