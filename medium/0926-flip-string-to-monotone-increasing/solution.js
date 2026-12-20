/**
 * @param {string} s
 * @return {number}
 */
var minFlipsMonoIncr = function (s) {
  let ones = 0; // '1's seen so far
  let flips = 0; // min flips to make the prefix seen so far monotone
  for (const ch of s) {
    if (ch === "1") ones++;
    else flips = Math.min(flips + 1, ones);
  }
  return flips;
};

module.exports = { minFlipsMonoIncr };
