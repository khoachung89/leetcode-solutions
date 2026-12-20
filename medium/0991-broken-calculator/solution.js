/**
 * @param {number} startValue
 * @param {number} target
 * @return {number}
 */
var brokenCalc = function (startValue, target) {
  // Work backwards from target: halve when even, otherwise add 1.
  let steps = 0;
  while (target > startValue) {
    target = target % 2 === 0 ? target / 2 : target + 1;
    steps++;
  }
  // Below startValue only "subtract 1" (forward) / "add 1" (backward) is left.
  return steps + startValue - target;
};

module.exports = { brokenCalc };
