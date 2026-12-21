/**
 * @param {string} s
 * @return {number}
 */
var maxActiveSectionsAfterTrade = function (s) {
  let ones = 0;
  for (const c of s) if (c === "1") ones++;
  let bestGain = 0;
  let prevZeroRun = 0; // length of the previous block of '0's (0 if none yet)
  const n = s.length;
  for (let i = 0; i < n; ) {
    let j = i;
    while (j < n && s[j] === s[i]) j++;
    if (s[i] === "0") {
      const run = j - i;
      // erasing the '1' block between two zero runs merges them; then the merged block turns to '1'
      if (prevZeroRun > 0) bestGain = Math.max(bestGain, prevZeroRun + run);
      prevZeroRun = run;
    }
    i = j;
  }
  return ones + bestGain;
};

module.exports = { maxActiveSectionsAfterTrade };
