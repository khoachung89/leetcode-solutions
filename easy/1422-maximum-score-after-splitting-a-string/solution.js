/**
 * @param {string} s
 * @return {number}
 */
var maxScore = function (s) {
  let onesRight = 0; // ones in the right part (starts as the whole string)
  for (const ch of s) if (ch === "1") onesRight++;
  let zerosLeft = 0;
  let best = 0;
  for (let i = 0; i < s.length - 1; i++) {
    // the cut goes after s[i]; both parts stay non-empty
    if (s[i] === "0") zerosLeft++;
    else onesRight--;
    best = Math.max(best, zerosLeft + onesRight);
  }
  return best;
};

module.exports = { maxScore };
