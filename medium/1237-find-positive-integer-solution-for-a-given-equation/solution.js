/**
 * // This is the CustomFunction's API interface (the test harness passes one in, as LeetCode does).
 * function CustomFunction() {
 *     @param {integer, integer} x, y
 *     @return {integer}
 *     this.f = function(x, y) { ... };  // grows strictly in x and in y
 * };
 */

/**
 * @param {CustomFunction} customfunction
 * @param {integer} z
 * @return {integer[][]}
 */
var findSolution = function (customfunction, z) {
  // Walk a staircase: x rises from 1 while y falls from 1000.
  const res = [];
  let x = 1;
  let y = 1000;
  while (x <= 1000 && y >= 1) {
    const v = customfunction.f(x, y);
    if (v < z) x++; // too small: only a larger x can help for this y
    else if (v > z) y--; // too large: only a smaller y can help for this x
    else {
      res.push([x, y]);
      x++; // each x (and each y) has at most one partner
      y--;
    }
  }
  return res;
};

module.exports = { findSolution };
