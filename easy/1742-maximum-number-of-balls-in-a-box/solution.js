/**
 * @param {number} lowLimit
 * @param {number} highLimit
 * @return {number}
 */
var countBalls = function (lowLimit, highLimit) {
  const boxes = new Array(46).fill(0); // digit sums up to 99999 are at most 45
  for (let x = lowLimit; x <= highLimit; x++) {
    let s = 0;
    for (let v = x; v > 0; v = Math.floor(v / 10)) s += v % 10;
    boxes[s]++;
  }
  return Math.max(...boxes);
};

module.exports = { countBalls };
