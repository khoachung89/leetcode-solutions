/**
 * @param {string} current
 * @param {string} correct
 * @return {number}
 */
var convertTime = function (current, correct) {
  const minutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  let diff = minutes(correct) - minutes(current);
  let ops = 0;
  for (const step of [60, 15, 5, 1]) { // each step is a multiple of the next one
    ops += Math.floor(diff / step);
    diff %= step;
  }
  return ops;
};

module.exports = { convertTime };
