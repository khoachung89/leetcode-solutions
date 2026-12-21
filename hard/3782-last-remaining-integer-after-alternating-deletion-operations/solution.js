/**
 * @param {number} n
 * @return {number}
 */
var lastInteger = function (n) {
  // the remaining numbers always form start, start + step, ..., count terms
  let start = 1;
  let step = 1;
  let count = n;
  let fromLeft = true;
  while (count > 1) {
    if (!fromLeft && count % 2 === 0) start += step; // from the right, the first term goes when count is even
    step *= 2;
    count = Math.floor((count + 1) / 2);
    fromLeft = !fromLeft;
  }
  return start;
};

module.exports = { lastInteger };
