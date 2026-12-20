/**
 * @param {string} licensePlate
 * @param {string[]} words
 * @return {string}
 */
var shortestCompletingWord = function (licensePlate, words) {
  const need = new Array(26).fill(0);
  for (const ch of licensePlate.toLowerCase()) {
    if (ch >= "a" && ch <= "z") need[ch.charCodeAt(0) - 97]++;
  }
  let ans = null;
  for (const w of words) {
    if (ans !== null && w.length >= ans.length) continue;
    const have = new Array(26).fill(0);
    for (const ch of w) have[ch.charCodeAt(0) - 97]++;
    if (need.every((c, i) => have[i] >= c)) ans = w;
  }
  return ans;
};

module.exports = { shortestCompletingWord };
