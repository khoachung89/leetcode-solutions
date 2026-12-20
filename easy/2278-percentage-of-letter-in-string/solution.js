/**
 * @param {string} s
 * @param {character} letter
 * @return {number}
 */
var percentageLetter = function (s, letter) {
  let hits = 0;
  for (const c of s) if (c === letter) hits++;
  return Math.floor((hits * 100) / s.length); // round down
};

module.exports = { percentageLetter };
