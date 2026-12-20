/**
 * @param {number} target
 * @return {number}
 */
var reachNumber = function (target) {
  target = Math.abs(target); // the walk is symmetric
  let k = 0;
  let total = 0;
  // Stop at the first k whose sum reaches the target with an even excess.
  while (total < target || (total - target) % 2 !== 0) {
    k++;
    total += k;
  }
  return k;
};

module.exports = { reachNumber };
