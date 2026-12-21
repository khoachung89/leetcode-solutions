/**
 * @param {string} s
 * @return {number}
 */
var numOfSubsequences = function (s) {
  let totalT = 0;
  for (const ch of s) if (ch === "T") totalT++;
  let l = 0, t = 0, lc = 0, lct = 0, bestC = 0;
  for (const ch of s) {
    bestC = Math.max(bestC, l * (totalT - t)); // insert 'C' before this letter
    if (ch === "L") l++;
    else if (ch === "C") lc += l;
    else if (ch === "T") { lct += lc; t++; }
  }
  bestC = Math.max(bestC, l * (totalT - t));
  // 'CT' subsequences, counted from the right
  let ct = 0, tt = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    if (s[i] === "T") tt++;
    else if (s[i] === "C") ct += tt;
  }
  // insert 'L' at the front, 'T' at the end, or the best 'C'
  return lct + Math.max(ct, lc, bestC);
};

module.exports = { numOfSubsequences };
