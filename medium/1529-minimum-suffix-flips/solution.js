/**
 * @param {string} target
 * @return {number}
 */
var minFlips = function (target) {
  let flips = 0;
  let current = "0"; // what the suffix from here currently holds after the flips so far
  for (const c of target) {
    if (c !== current) {
      flips++;
      current = c;
    }
  }
  return flips;
};

module.exports = { minFlips };
